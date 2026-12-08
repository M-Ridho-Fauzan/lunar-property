# Lunar Property foundation report

**5 December 2026 · local engineering baseline · public release blocked**

## 1. Executive summary

The supplied directory contains a Velite publishing starter, two requirement PDFs and a proposed Foundation Pack. It can support the approved static-first design after build repair. The initial content and production builds failed, the home page returned HTTP 500, and the production audit reported 4 critical and 21 high findings. Sections 2?15 preserve that baseline. The [remediation results](#roadmap-step-1-remediation) record the repaired build and current dependency audit.

## 2. Repository assessment

| Area | What was observed |
|---|---|
| Checkout | `git status --short --branch` failed. No .git at or above the supplied root. Branch, remote, history, tracked status, authorship and pre-existing diffs are unknown. No repository was initialized. |
| Installed stack | Single ESM pnpm package. Next 16.0.7, React/DOM 19.2.1, Velite 0.4.0, transitive MDX 3.1.1, TypeScript 5.9.3, Tailwind and its PostCSS plugin 4.3.5, typography 0.5.20, PostCSS 8.5.34, next-themes 0.4.6, Shiki 3.23.0, rehype-pretty-code 0.14.6. Manifest ranges were checked against the v9 lockfile and installed package metadata. |
| Routes and content | Root post list, MDX `/[slug]` with About/Contact, Markdown `/posts/[slug]` with two posts. Both detail types use static params and missing-record handling. Five existing collections. No Lunar unit route, form, site-mode implementation, API, db or auth. |
| UI and assets | Root max-width article layout, system theme, toggle, Callout, MDX renderer, Tailwind prose/highlighting and starter favicon. Sample photos, demo audio/video and attachments belong to the starter. No separate approved Lunar logo files or property image library identified. |
| Build and typing | Unawaited Velite import/build in next.config.ts. Timestamp in velite.config.ts invokes shell Git with a path and no handled failure. Before checks, .velite contained only index.js and index.d.ts. Strict TypeScript and aliases are configured. public/static had no generated assets. |
| Publishing debt | The draft predicate derives taxonomies but leaves exported posts and counts unfiltered. Post permalink uses /blog while the route and links use /posts. Layout has generic metadata and lang=en. A new visitor gets the system theme. The toggle compares theme rather than resolvedTheme and can leave the first click visually ineffective. |
| Maintenance | Next config still includes an inactive webpack example. Several dependencies serve syntax-highlighted demo posts. Type/build packages are all production dependencies. Reassess once the retained starter content is decided. No redundant runtime package removal was justified in this phase. |
| Project settings | Root TS, Next, PostCSS, pnpm, .gitignore and VS Code settings inspected. No .env file, .github workflow, Dependabot config, lint/format config or persistent test suite identified. .gitignore ignores .agents, including the project skills. No evidence that these skills would reach a new checkout. |

## 3. Environment capability matrix

“Works” below means the indicated operation succeeded this session. “Absent” means absent from the inspected project, configured MCPs or PATH as specified. A missing executable does not establish machine-wide absence. Versions shown are executable, package or plugin versions as labeled.

| Tool / version | Installation, auth and session evidence | Purpose, overlap, prerequisites and recommended configuration |
|---|---|---|
| Windows NT 10.0.19045 / Windows PowerShell 5.1.19041.6456 | OS and shell queried. Local, no auth. | Baseline environment. Preserve space-containing paths and use argument arrays. |
| Node 22.14.0 / pnpm 10.14.0 / npm 11.13.0 | Versions ran. pnpm/global shims needed scoped access to the user profile. Local project commands ran via pnpm. | Use pnpm and its existing lock. npm overlaps. Pin the chosen runtime/package manager in the real checkout after approval. |
| Git 2.48.1.windows.1 / ripgrep 15.2.0 | Executables ran. No Git checkout here. Remote credentials untested. | Source provenance and file inspection. Supply authoritative checkout. Make content independent of history. |
| Codex CLI 0.174.0 | Version, plugin inventory and safe MCP status fields retrieved. Active agent session works. Account identity and tokens uninspected. | Keep current config. Managed .agents edits require scoped filesystem permission. No global setting change needed. |
| Context7 plugin 1.0.2 | Installed, enabled, CLI reports OAuth. Library resolution and version-requested documentation returned results. | Use narrow queries and tagged upstream fallback. Retrieval is network-dependent and may select a nearby patch. |
| Chrome DevTools MCP plugin 1.15.0 | Installed/enabled. CLI reports auth unsupported. Listed pages, loaded public sites, emulated a phone and inspected DOM and screenshots. | Use for debugging, traces and responsive diagnosis. Browser access is powerful. Use isolated contexts for public research. |
| Playwright CLI 0.1.25 + project skill | Global executable and local instructions. Open/evaluate/close succeeded, HeadlessChrome 158 reported. Local GET / observed HTTP 500. No login required. | Exploratory journeys. Overlaps DevTools on snapshots. Prefer installed CLI over commands that download packages. |
| Playwright Test / axe-core | No project runner, tests, direct or locked axe package. Auth unnecessary. | Proposed one regression suite with accessibility and visual assertions. Requires approved dev packages and browser binaries in CI. CLI availability alone cannot run these gates. |
| ESLint / formatter / Vitest | No project configs, local binaries or scripts identified. | Propose compatible flat config and explicit lint. Select a single unit runner when there is testable logic. Defer formatter adoption pending scope review. |
| Lighthouse CI | No local project integration or lhci on PATH. DevTools debugging is available. | Measure a working production build first. Review repeatable baselines before introducing CI budgets or hosting results. |
| Impeccable 4.13.1 | Global skill readable. Windows launcher can download and cache a checksummed engine. Bundled/canonical cached binary not found in checked paths. Engine invocation unverified. | Design review guidance used as text. Use the PDF and DESIGN.md for project-specific direction. Approve a binary download separately if needed. |
| Marketing / Web Quality / Vercel skills | SEO Audit 2.2.10, Web Quality Audit 2.0 and Vercel React Best Practices 1.0.0 read from global skills. No account required to read. | Use one topic-specific guide per task. Web Quality's optional shell analyzer and related scripts were not installed as hooks. No duplicate React/SEO toolkit needed. |
| Security best practices / threat model | Local guidance discoverable, including duplicate security-best-practices entries. Formal threat-model execution untested. | Use a single source-review guide. Revisit threat modeling for a material change in trust boundaries. |
| Public web / Firecrawl | Web reader and search returned first-party pages. Firecrawl absent from session MCP inventory and PATH. No Firecrawl authentication checked. | Existing public research capability suffices. Bulk crawling would add third-party access, cost and permission scope with no present need. |
| pnpm audit / Gitleaks / Dependabot | Registry query worked. Gitleaks absent from PATH. No .github/dependabot.yml or GitHub checkout here. Account status unverified. | Use lockfile audit now. Add redacted current-tree/history scanning and dependency updates after repository ownership and CI approval. |
| Docker CLI 27.5.1 / Strix | Docker version returned with a sandbox config-access warning. Daemon untested. Strix skill exists, CLI absent from PATH, no instance/account tested. | Neither is needed for the build, browser tests or dependency triage. No service or active security workflow configured. |
| Python 3.13/3.14 / pdftotext 4.00 / Windows.Data.Pdf | Python 3.13 ran the skill validator with PyYAML. Xpdf extracted text, Windows PDF rendered all pages. Local, no auth. | Existing local tools suffice for source inspection. Do not upload the private PDFs. |
| Vercel / GitHub CLI | No vercel or gh on PATH. No connected hosting project, domain control or remote repository verified. | Deployment and hosted CI require maintainer ownership and separate authorization. No account connected. |

## 4. Confirmed requirements

Landing-oriented, backendless apartment presentation, organic discoverability and a CTA per apartment are owner requirements. Static-first App Router/TypeScript/Velite, Vercel, a temporary prototype host and client-side WhatsApp prefilling are accepted technical decisions. The visitor reviews and manually sends. The site cannot reserve, charge or confirm availability. See [requirements register](REQUIREMENTS.md).

## 5. Requirement conflicts

The owner mockup's central contact form yields to unit-specific inquiries. Daily/monthly versus hourly/overnight remains unresolved per unit. The visual PDF's final backend page contains filler. Owner examples of transfer/check-in describe offline operations. Sample statistics, testimonials and contact data cannot serve as proof. The older pack assumes Next 15, nonexistent examples and docs/references. The actual source root is app/, the PDFs are in docs/preferences/, and the build is not publishable.

## 6. Missing owner information

The minimum useful evidence is one real unit with permitted photos and rental terms, both logo variants and rights, an approved inquiry destination and message, and an authorized domain/hosting owner. Hours, address, review permissions, policy text, language and other disputed claims remain in the [owner register](OPEN-QUESTIONS.md). Missing launch evidence does not prevent isolated build repair.

## 7–8. Documentation audit and changes

| Files | Resolution |
|---|---|
| AGENTS.md, README.md, docs/START-HERE.md | Replaced duplicated blanket instructions, obsolete installation recipe and initial audit prompt with conditional routing, actual commands and a handoff. |
| PRODUCT.md, docs/REQUIREMENTS.md, docs/OPEN-QUESTIONS.md | Distinguished owner scope, technical decisions, references, placeholders, conflicts and unanswered questions. Assigned decisions and interim handling. |
| DESIGN.md, docs/CONTENT.md | Defined semantic roles, readable color pairs, responsive scales, form states, media rights and unit verification rules. Removed a reference to an absent example schema. |
| docs/ARCHITECTURE.md, docs/SEO.md, docs/DEPLOYMENT.md | Compared current source to proposed build ordering, publication selector, host/indexing gates and local inquiry behavior. |
| docs/TESTING.md, docs/SECURITY.md, docs/RESEARCH.md | Replaced unchecked tool assumptions with real baseline, research sources, acceptance tests and review boundaries. |
| docs/FOUNDATION-REPORT.md, docs/READINESS-CHECKLIST.md | Added dated findings, decisions and verifiable rollout gates. |
| package.json, four .agents/skills/lunar-*/SKILL.md files | Added a dependency-free typecheck command. Refined triggers, required context, tools, evidence and limits for each local workflow. |

The historical review in .agents/decisions and the alternate __AGENTS-nulled.md were treated as prior notes. For example, the current post route does set a description when supplied. Only AGENTS.md is the active root instruction file. Both PDFs stayed at their original paths.

## 9. Plugin and skill assessment

The two locally configured MCP servers reported by `codex mcp list` are Context7 and Chrome DevTools. The CLI also lists enabled curated plugins OpenAI Templates 0.1.1, Pages 0.1.26, Sites 1.1.7, Plugin Management 0.1.0, Work Pets 0.1.6 and Visualize 1.0.89. Session-supplied app tools are distinct from these two local server registrations. Unrelated connectors were not exercised or authenticated.

There are 26 directories in the global .agents skills root. They cover accessibility, AI SEO, API/interface design, best practices, content strategy, copywriting, Core Web Vitals, skill discovery, GitHub CI, Impeccable, SEO optimization/audit, Strix guidance, performance, Next scaffolding, security review/threat modeling, Sentry, SEO, site architecture, test-driven development, React composition/best practices/view transitions, web design guidelines and web quality audit. The user Codex skills root also contains Figma implementation, security best practices and Vercel deploy. Its system directory contains create-statusline, imagegen, openai-docs, review-agent, skill-creator and skill-installer on disk. The session catalog determines which can actually be invoked.

The project exposes the four Lunar workflows, playwright-cli and seo-geo. The third-party GEO skill requires a pinned research pack and contracts. Only seo-geo appears in skills-lock.json. Its broader delivery contract is unnecessary for this initial research. The Playwright instructions include state/auth and generic shell permissions beyond an ordinary visual check. Use scoped local browser sessions. The four Lunar skills are text-only. Their names were discoverable in the session catalog and all four revised files passed quick_validate.py. No fresh-session automatic selection test was performed.

Maintenance evidence is limited to installed manifests, skill frontmatter, the lockfile, readable launchers, scripts and current upstream docs. Maintainer activity, service quotas, service contracts and SLA were not independently established. No external skill was installed, granted broader permissions or registered as a hook.

## 10. Smallest coherent toolset

Keep pnpm, Velite, TypeScript, Next, Context7, the browser CLI and DevTools. Use existing web research and narrowly relevant skill guidance. Propose ESLint and Playwright Test plus axe first. Reuse the browser suite for snapshots. Consider a TS-aware unit runner when form/eligibility utilities land, a history secret scanner once Git is available, and Lighthouse CI once production can render. Additional crawler subscriptions, autonomous testing services and a second publishing stack add no required coverage at this stage.

## 11. Research findings

Jakarta serviced-residence operators surface room collections, location detail, operational FAQs and WhatsApp contact. A mobile inspection of Sovana showed a serif photo hero and persistent actions. The Travelio result combined building, room type and duration, a candidate search intent subject to owner inventory. No keyword volume, traffic or conversions were measured. The [research log](RESEARCH.md) records five benchmarks, the narrow-screen evidence, official SEO eligibility rules and version-specific technical sources.

## 12. Design system readiness

The approved PDF direction and proposed theme tokens now have defined uses, type/spacing scales, error/focus states and accessibility checks. Calculated light gold on the light canvas is 3.18:1, insufficient for normal text. A proposed darker link color reaches 5.89:1. The current starter does not implement this design. Original brand assets, licensed property images, approved copy and a working browser target are necessary for visual acceptance.

## 13. Architecture and configuration recommendations

Keep the existing root-level architecture. Prioritize Git-independent timestamps, ordered content compilation, strict mode validation and one eligible-record selector before a detail template. Keep server-rendered facts and isolate client form state. Bind every live destination to verified config. Apply noindex at all temporary hosts, including production-mode deployment aliases. The [architecture plan](ARCHITECTURE.md) covers metadata, TS, ESLint, fonts/images and the approval tests.

## 14–15. Testing, security and baseline results

| Check actually attempted | Outcome on 5 December |
|---|---|
| Git status | Failed. No Git repository available. |
| TypeScript CLI and new `pnpm run typecheck` | Passed, exit 0, using generated declarations already present. This result cannot certify a complete content build. |
| `pnpm run content` | Failed, exit 1. Velite post timestamp called git log, which reported missing repository metadata. Generated collection JSON absent. |
| `pnpm run build` | Failed, exit 1. Next 16.0.7 Turbopack began a production build and Velite rejected on the same Git command. A browser-mapping freshness warning also appeared. |
| Loopback dev server + Playwright CLI GET / | HTTP 500, empty title and no main heading in the inspected document. Dev console reported missing generated collection JSON, including categories.json. No usable Lunar screen for responsive, hydration, accessibility or visual acceptance. |
| `pnpm audit --prod` registry data | 4 critical, 21 high, 26 moderate, 4 low. Returned advisory package names include next, postcss, sharp and postcss-selector-parser. Counts describe the graph in this workspace. Reachability and exact remediation require triage. No fixes applied. |
| Secret-pattern smoke check | Limited name-only ripgrep search of the workspace for selected private-key, AWS and GitHub token patterns returned no matching files. No Gitleaks or Git history check. |
| Four local skill validators | All four passed the official quick validator under Python 3.13. Human review checked workflow purpose and limitations. |
| PDF, docs and tools | Extracted and rendered both original PDFs locally. Compared both PDF SHA-256 hashes before and after the audit. Checked 16 foundation documents, four Lunar skill files and 41 local Markdown links with zero broken targets. Verified Context7 retrieval and browser automation. See [research](RESEARCH.md) for what was actually inspected. |
| Other product gates | Lint, unit/E2E suites, axe, approved screenshot comparisons and Lighthouse were not run. Project setup and/or a working release target are missing. Deployed headers, field CWV, domain and WhatsApp destination remain unverified. |

## 16. Remaining blockers

Local prototype indexing, inquiry and draft gates passed. Public sharing still requires authoritative source history and evidence from the actual preview aliases and release environment. Production also needs owner-approved units, assets, terms, official domain and a verified inquiry destination.

## 17. Decisions requiring approval

The maintainer approved the build repair, compatible security patches and distribution of reviewed project skills. Dependency changes for lint/testing and future Git/CI or hosting setup remain separate decisions. Owner approval is required for release facts, contact, policies and indexing. The governing scope requires separate approval before full website implementation. This remediation installed only the targeted dependencies and stopped at roadmap step 1.

## 18. Prioritized implementation roadmap

1. **Restore the build and triage advisories.** See the [remediation results](#roadmap-step-1-remediation) for the tested builds, dependency audit and skill distribution.
2. **Prove prototype containment.** Local gates passed. See [prototype verification](#prototype-safety-and-quality-infrastructure) for host simulations, draft and inquiry checks and the remaining deployed-host verification.
3. **Implement one vertical slice after approval.** With one reviewed unit or clearly labeled prototype fixture, connect landing → static detail → client-side message preview. Verify both themes and mobile interaction before expanding the catalog.
4. **Prepare the official launch.** Verify owner records and rights, approved host, destination, SEO and quality gates, then obtain explicit release approval. Use the [readiness checklist](READINESS-CHECKLIST.md) to record evidence.


## Roadmap step 1 remediation

Post timestamps now come from an explicit frontmatter modification date or the publication date. Time-zone-free legacy date-times are interpreted as UTC. Git history and machine time have no effect on those values. Next awaits the strict Velite compile in its development and production-build phases. Development starts one content watcher. A content validation failure stops Next before route generation.

Project Git ignore rules allowlist the four Lunar SKILL.md files. A temporary checkout tracked all four and ignored representative private agent notes, extra files in allowed skill directories, other local skills, .codex settings, .aws credentials and local environment files. The supplied workspace still has no authoritative Git history. The index and history in that checkout remain unverified.

### Dependency triage

| Advisory path | Applicability and fixed version |
|---|---|
| Direct Next.js 16.0.7 | Runtime App Router and image optimization are present, so the starter's lack of custom Server Actions does not remove framework exposure. The audit required Next 16.4.5 or later within the 16 series. Pinned 16.4.6. [Next.js release](https://github.com/vercel/next.js/releases/tag/v16.4.6) |
| Next ? PostCSS 8.4.31 | Affected Next dependency. Next 16.4.6 resolves PostCSS 8.5.23, the highest fixed floor in the baseline audit. The project direct PostCSS 8.5.34 already met it. [PostCSS advisory](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp) |
| Next and Velite ? sharp | Next uses sharp at runtime for optimized images. Velite uses it at build time for trusted repository image metadata and blur placeholders. Next now resolves 0.35.6. The intermediate audit still reported three high findings on Velite's 0.34.5. Its 0.34 range has no listed fix for those findings, so a parent-scoped override aligns both paths at 0.35.6. [Latest applicable sharp advisory](https://github.com/advisories/GHSA-wq5f-xc86-pv6w) |
| Tailwind Typography ? postcss-selector-parser 6.0.10 | The vulnerable parser runs during CSS compilation. Pinned 6.1.5 with a parent-scoped override. [Selector-parser advisory](https://github.com/advisories/GHSA-rj75-hqrm-r3gf) |

Final production and full pnpm audits exited 0 and reported zero known advisories in the resolved graph. React, React DOM and Velite stayed on their existing versions. pnpm reported its default build-script restrictions for esbuild and sharp. No lifecycle permissions were widened.


### Verification results

| Check | Actual result |
|---|---|
| Strict `pnpm run content` and `pnpm run typecheck` | Passed in the workspace. Final date validation also passed standalone content and TypeScript checks. |
| Production build | `pnpm run build` passed in the workspace. Both final clean fixtures ran `pnpm install --frozen-lockfile --prefer-offline`, `pnpm run build` and `pnpm run typecheck` successfully. Initial offline-only fixture installs lacked a cached tarball. The frozen retry fetched missing packages and installed the same lockfile. |
| Clean fixture coverage | Both paths contained spaces and started without Next, Velite or generated asset output. The archive had no Git history and used America/Los_Angeles. The temporary Git fixture used commit e1f0378 and Asia/Jakarta. The publication date matched across both. The archive's explicit offset timestamp normalized to UTC and the Git fixture fell back to publication date. Both verified cover dimensions, WebP blur data and the referenced generated image. |
| Invalid content | A temporary invalid date produced a field-level validation error. Next exited 1 before starting optimized compilation. |
| Playwright production smoke | On the final clean archive build at 390 and 1440 CSS pixels, the home, About, Contact and Hello world routes returned 200, expected content rendered, and the optimized cover loaded. The missing post returned 404. No page, console or failed local request errors occurred on the successful routes. |
| Development watch | The first cross-drive junction fixture could only verify generated JSON. With a local frozen install, Turbopack dev returned HTTP 200 for the starter home and the temporary post after creation and edit. After deletion, the post returned 404. The assertions allowed time for Turbopack to refresh after each Velite write. |
| Git distribution and audits | The temporary index tracked exactly the four allowlisted skill files under .agents. Private probe paths stayed ignored. Both final audit scopes exited 0. The final lockfile SHA-256 is `494735af225938c98a1f49273873026238f79320eafa7a42f374e2c9a511a537`. |


## Prototype safety and quality infrastructure

Verified on 6 December 2026 in the relocated `template-nextjs-16` folder. Its original lockfile matched the recorded remediation digest. A frozen install, strict content generation, typecheck, production build and full dependency audit passed before changes. The authoritative Git repository was still unavailable.

Mode defaults to prototype, including invalid settings and non-production Vercel targets. The default artifact sends noindex in HTML and response headers. With production settings, every other hostname still receives the noindex header. The exact synthetic canonical hostname bypassed that header locally. Its starter HTML still carries noindex because there are zero verified production records. Crawlers can read the directives because robots.txt permits crawling, and the starter exposes no sitemap.

Velite checks page and post eligibility before compiling text or copying assets. Drafts are excluded in both modes. Production also excludes unverified records. The previous configuration reproduced a draft leak into generated posts. Regression tests now cover Markdown and MDX drafts, the generated taxonomy, a draft-only attachment, listing visibility, and HTTP 404 responses for direct draft and unknown-slug requests. The synthetic inquiry renders in prototype only and keeps its text in browser memory.

| Gate | Observed result |
|---|---|
| Strict content and typecheck | Passed. The prototype compiled both existing starter posts and excluded draft fixtures. |
| ESLint | Passed with ESLint 10.16.0, TypeScript ESLint 8.74.0 and the Next 16.4.6 Core Web Vitals plugin. The broader preset was replaced because some of its peers require ESLint 9. |
| Prototype Playwright run | 8 passed, 1 production-only test skipped. A production build of the prototype returned noindex and served the expected starter routes. The inquiry created no submission, outbound request, popup or stored sample text. axe-core reported zero violations on the tested inquiry screen against the selected WCAG 2.x A/AA rules. |
| Production-configured Playwright run | 7 passed, 2 prototype-only tests skipped. A second production build verified host-specific indexing behavior, ignored a conflicting forwarded-host header, excluded unverified and draft records, and returned 404 for the synthetic inquiry and unknown slugs. Both runs used Playwright Test 1.65.2 and existing Chrome. |
| Dependency audit | Both production and full audits exited 0 with zero known advisories. The installed axe-core version is 4.14.1. Final lockfile SHA-256 is 62221274941e4c2ed47a22c496e52451dd045d97d510f0c8b82c50144f16fd90. |

The host checks exercised loopback Next.js using synthetic request hosts. Vercel alias responses, authoritative history and history secret scans remain unverified. Complete owner-approved production content, real domain and recipient verification, and full accessibility and release smoke checks before publishing.


## Apartment publishing foundation

The existing lockfile matched its recorded digest. Strict content, typecheck and the production build passed before changes. Production and full audits found zero known advisories. This phase reused the mode, host headers, local inquiry preview, ESLint, Playwright and axe-core already installed.

Velite now gates apartment records before compiling MDX and copying their media. Drafts stay outside both artifacts. Production excludes demos and unverified records and requires a structurally valid, owner-approved recipient setting. A single generated collection supplies the plain listing, static detail routes and their metadata. The only shipped apartment examples are synthetic.

| Check | Actual result on 6 December 2026 |
|---|---|
| Strict content and typecheck, ESLint | Passed. The lockfile and dependency versions were unchanged. |
| Production-configured Playwright build | 11 passed, 2 prototype-only checks skipped. Temporary and alternate hosts kept noindex. Demo, draft, unknown apartment and inquiry fixture URLs returned 404. |
| Prototype Playwright build | 12 passed, 1 production-only check skipped. The labeled demo rendered, draft and unknown URLs returned 404, and the draft photo was absent from generated assets. The inquiry text stayed local. Axe reported zero violations on the inquiry, apartment listing and apartment detail under the selected WCAG 2.x A/AA rules. |
| Isolated strict Velite probes | No production apartment was emitted without a recipient. With a synthetic recipient, Velite exported the verified synthetic apartment and omitted the recipient from JSON. Invalid duration, a duplicate slug and a missing local photo each failed the strict build. |

Changed code lives in `velite.config.ts`, `lib/apartment-schema.ts`, `lib/site-policy.ts`, `lib/content.ts`, `app/layout.tsx` and the two `app/apartemen` routes. Added synthetic MDX and PNG fixtures under `content/apartments`. Regression changes are in `playwright.config.ts` and the apartment schema, apartment routes and prototype specs.

The foundation is ready for the approved vertical slice. Actual publication still requires authoritative Git history and secret scans, owner-verified inventory and photo rights, a verified WhatsApp recipient and official domain, and checks against the actual deployment aliases. Live handoff and full-site design, usability and performance checks remain later release gates.


## Phase 04 design system

The source PDF and existing design contract supply the palette, type and restrained editorial direction. The shared shell and existing sample routes now use semantic colors, portrait and landscape layout foundations, visible focus, 44px controls, and self-hosted Cormorant Garamond and DM Sans. The brand treatment uses text while original logo files and their rights await approval. The prototype uses the existing synthetic apartment and image.

The baseline followed the OS theme and its compact header split the inquiry label mid-word. The current design starts dark, persists a keyboard-selected light theme, and fits the four prototype navigation labels on one row at 320px. The inquiry regression exposed unrelated Contact media prefetching. The two editorial sample links now load on navigation, and the existing inquiry safety assertions pass.

| Check | Result on 6 December 2026 |
|---|---|
| Lint, typecheck and production builds | Passed. Both build modes retained the current publication rules and indexing guards. No package or lockfile changes. |
| Production-configured Playwright | 12 passed, 2 prototype-only checks skipped. |
| Prototype Playwright | 13 passed, 1 production-only check skipped. Covered keyboard skip and theme controls, persisted light preference, and local-only inquiry behavior. |
| axe-core | Zero violations in the selected WCAG checks on the inquiry, listing and sample detail at 390px in both themes. |
| Playwright CLI | Captured the sample detail at 320, 390, 768 and 1440 CSS pixels in both themes, with two additional screenshots of the listing and the inquiry preview. Both local fonts and the sample image loaded. No horizontal overflow, console errors or failed local response status occurred in the captured routes. |
| Chrome DevTools | Independently inspected the eight viewport and theme combinations. Navigation stayed on one row at 320px. Navigation and theme targets were 44px. Computed transitions were zero with reduced motion. The accessibility tree exposed the skip link, landmarks, pressed theme state and labeled sample image. |
| Mobile Lighthouse snapshot | The final synthetic apartment report scored 100 for accessibility with no failed audits. The sample description cleared the initial metadata finding. |

| Viewport | Dark | Light |
|---|---|---|
| 320px | [Dark](evidence/phase-04/320-dark.png) | [Light](evidence/phase-04/320-light.png) |
| 390px | [Dark](evidence/phase-04/390-dark.png) | [Light](evidence/phase-04/390-light.png) |
| 768px | [Dark](evidence/phase-04/768-dark.png) | [Light](evidence/phase-04/768-light.png) |
| 1440px | [Dark](evidence/phase-04/1440-dark.png) | [Light](evidence/phase-04/1440-light.png) |

Additional captures include the [listing](evidence/phase-04/catalog-1440-dark.png) and [local inquiry preview](evidence/phase-04/inquiry-390-light.png).

Changed files include `app/globals.css`, the root layout and existing homepage, MDX page, post, apartment and prototype inquiry templates, `components/mode-toggle.tsx`, `components/callout.tsx` and `components/media-figure.tsx`. The About and Contact sample MDX headings and image alt handling were aligned with the new shell. The synthetic apartment MDX uses its existing sample copy for the meta description. Assets include two WOFF2 files with their license notices. Regression changes are in `tests/design-system.spec.ts` and `tests/prototype.spec.ts`. Documentation changes are in DESIGN.md, this report and the readiness checklist.

The Impeccable launcher could not initialize its engine cache. Review used its written guidance, the source PDF, the Web Interface Guidelines and browser evidence. The local design system is ready for the next approved product slice. Final logo and property assets, localized production copy, owner content approvals, authoritative Git and secret history, and deployed-host checks remain release gates.

## Phase 05 landing page and apartment catalog

**6 December 2026 · local Phase 05 working tree based on `f4f2432`**

The current directory, writable project workspace and Git root match `D:\All Gabut\Gawe\Aprtement Transit V2\nextjs`. The handoff tree was clean. `git rev-parse HEAD origin/main` and `git ls-remote --exit-code origin refs/heads/main` matched `f4f2432981e6ba749e4f17a253edb1ba967b7c6f` on [origin](https://github.com/M-Ridho-Fauzan/lunar-property). History contains the initial commit and the Phase 01–04 handoff. The checkout tracks the four reviewed Lunar skills, project settings, lockfile and Phase 04 evidence. Both private requirement PDFs are also tracked despite the ignore rule. They sit outside the website asset directory. Review repository access and private-source handling with the maintainer before sharing.

The landing page introduces Lunar Property and features up to three eligible apartments in collection order. The catalog uses every eligible record. Both share a server-rendered offering and rental terms, including building, city, area, room type, capacity, enabled duration ranges and any supplied price with its basis. The single demo studio has no published rate. Its detail page offers a local inquiry preview bound to the unit. The standalone inquiry fixture and sample article links remain reachable.

Two original ImageGen studies depict a cratered moon over curved balconies and a sunlit fictional studio with a linen daybed. The architectural illustration stays dark in both themes. The studio image and its credit belong to the demo MDX record and follow its publication gate. Both images use local WebP sources and responsive Next image delivery.

| Gate | Verified result |
|---|---|
| `pnpm run content`, `pnpm run lint`, `pnpm run typecheck` | All exited 0 with the existing dependencies and lockfile. |
| `pnpm run test:e2e` with installed Chrome | Playwright ran `pnpm run build` for each mode. Prototype passed 14 tests, with one production-only skip. With `LUNAR_TEST_PRODUCTION=1`, 13 passed, with two prototype-only skips. The recipient was empty in both runs. |
| Apartment journey | Followed the landing CTA through the catalog to the sample detail, opened the unit inquiry by keyboard and verified the unit name and text in the local preview. Production rendered the homepage empty state, omitted catalog links, returned 404 for the empty catalog and demo detail, and excluded the studio image from generated assets. |
| Accessibility | axe-core returned zero violations for the selected WCAG A/AA rules at 390px in both themes on the landing, catalog, sample detail and standalone inquiry. Keyboard skip, theme persistence and local-message containment checks passed. |
| Playwright CLI and Chrome DevTools | Inspected both pages at four widths in both themes. Each had one main heading, loaded imagery, a unit link at least 44px high and no horizontal overflow. DevTools confirmed visible focus and reduced-motion control transitions of zero duration. A separate 200% CSS zoom probe with a long Indonesian unit name fit both pages. The final CLI capture returned 16 screenshots and zero page, console or HTTP errors. |
| Raw HTTP on `127.0.0.1:43925` | Home, catalog, sample detail and inquiry returned 200 with HTML and header noindex. The initial home and catalog HTML linked to the sample detail. Draft and unknown apartment paths returned 404, robots.txt allowed crawling and sitemap.xml returned 404. The sampled private PDF URL returned 404. |

The initial mobile caption overlapped the moon, and the desktop crop clipped its upper edge. The final captures show the repositioned caption and corrected crop. The first screenshot sweep timed out while the saved theme was being restored. Waiting for the toggle and document state to agree resolved it. The Impeccable engine could not initialize its external cache. Review used its written guidance, the supplied visual references and browser evidence.

| Viewport | Landing | Catalog |
|---|---|---|
| 320px | [Dark](evidence/phase-05/home-320-dark.png) · [Light](evidence/phase-05/home-320-light.png) | [Dark](evidence/phase-05/catalog-320-dark.png) · [Light](evidence/phase-05/catalog-320-light.png) |
| 390px | [Dark](evidence/phase-05/home-390-dark.png) · [Light](evidence/phase-05/home-390-light.png) | [Dark](evidence/phase-05/catalog-390-dark.png) · [Light](evidence/phase-05/catalog-390-light.png) |
| 768px | [Dark](evidence/phase-05/home-768-dark.png) · [Light](evidence/phase-05/home-768-light.png) | [Dark](evidence/phase-05/catalog-768-dark.png) · [Light](evidence/phase-05/catalog-768-light.png) |
| 1440px | [Dark](evidence/phase-05/home-1440-dark.png) · [Light](evidence/phase-05/home-1440-light.png) | [Dark](evidence/phase-05/catalog-1440-dark.png) · [Light](evidence/phase-05/catalog-1440-light.png) |

Public release still requires private-source review and redacted secret scans, owner-approved inventory, asset rights and terms, a verified recipient and official origin, final localized accessibility and performance acceptance, and deployed-host checks. Phase 05 ran on loopback only.

## Phase 05.1 motion design and visual refinement

**7 December 2026 · local working tree based on `c366bf9` · Chrome on loopback**

Before editing, Playwright CLI and Chrome DevTools inspected the Phase 05 homepage and catalog. The heading and cover stayed stationary on entry and focus, while navigation and button feedback mostly changed color. A 390px homepage reload trace also measured 0.1333 CLS. Delaying the local fonts reproduced a 26px masthead height change at an effective width of 375px when the prototype badge wrapped.

The implementation uses CSS entrances, a two-step hero stagger, a native scroll-driven accent rule, cover and arrow feedback for apartment links, a navigation underline and a short theme-icon turn. The palette switches immediately for readability. The LCP image stays fully visible and stationary. The layout preloads both existing local fonts and controls how the masthead wraps near the mobile breakpoint. Reused the existing images. Motion for React would add a runtime for interactions already handled by CSS. No new dependencies, client components, hydration gates or scroll listeners were introduced. [Motion timings and fallback behavior](../DESIGN.md#motion-in-the-apartment-journey)

| Local gate | Result |
|---|---|
| `pnpm run lint` and `pnpm run typecheck` | Both exited 0. |
| `pnpm run test:e2e` with installed Chrome | Prototype passed 16 tests with one mode-specific skip. With `LUNAR_TEST_PRODUCTION=1`, production passed 15 with two mode-specific skips. Each suite ran a strict Velite build and `pnpm run build`. |
| Publication and static HTML | Static hero content, catalog navigation and unit anchors worked with JavaScript disabled. Prototype HTML requests returned noindex. The production suite confirmed the empty catalog and demo URLs returned 404, draft and demo assets were excluded, and the local-only inquiry safeguards passed. |
| Accessibility and input | Zero axe violations under the selected WCAG A/AA rules across four prototype routes in both themes. Keyboard skip, focus, theme persistence and the touch journey from landing to local unit inquiry passed. |
| Motion matrix | Playwright CLI verified 32 landing/catalog states at 320, 390, 768 and 1440px, both themes and both motion preferences. Checked full-opacity copy, stationary hero image, focus outline, cover response and viewport overflow. No reported console, page or HTTP errors. Chrome DevTools independently inspected the mobile, tablet and desktop states. |
| Timing | Desktop headline replay produced 35 distinct transform samples, a 17ms 95th-percentile frame interval and zero intervals over 50ms. The body followed at 65ms. Pointer hover reached scale 1.025 and the accent rule reached full length on scroll. Reduced motion rendered stationary headings and zero-duration cover feedback. |
| Load performance | Same 390×844 Chrome viewport on loopback, unthrottled, one warm-up and five measured navigations per route and build. Median LCP was 108 → 100ms on home and 80 → 76ms on catalog. All ten final samples recorded zero CLS. Encoded CSS grew by 756 bytes (7,733 → 8,489). Encoded static JS held at 146,350 bytes on home and 152,286 on catalog. |
| Separate DevTools reload trace | At 390px and 1× CPU, homepage LCP was 449 → 251ms and CLS went from 0.1333 to 0.00. These local observations do not establish a field improvement. |

[Desktop catalog keyboard focus](evidence/phase-05-1/catalog-focus.png) · [Mobile landing with reduced motion](evidence/phase-05-1/home-reduced.png)

The Impeccable executable could not initialize its external engine cache. Review used its written guidance and the running pages. The permanent image-sourcing policy now lives in AGENTS.md and is linked from the Lunar design, content and release skills. An unauthenticated GitHub metadata check confirmed public visibility. Both requirement PDFs are tracked from the initial commit. The proposed containment and historical remediation steps require maintainer approval. [Private-source review](SECURITY.md#private-requirement-pdfs)

## Phase 06 apartment detail and WhatsApp CTA

**8 December 2026 · working tree based on `eb90bac` · Chrome on loopback**

The detail pairs a responsive, captioned gallery with the Velite-backed overview, facilities and rental terms. It preserves the existing header, footer, Tabler integration, floating CTA and CSS entrances. The demo reuses its labeled illustration. The masthead now responds to its available width after the zoom check exposed an overlap.

The existing installation uses Next 16.4.6, React 19.2.1, Tailwind CSS 4.3.5 and Tabler 3.55.0. Context7 and the official shadcn/ui docs informed a manual adoption of the Native Select source. The component uses local field tokens and Tabler. Phase 06 adds no dependency or starter theme. [Tailwind v4 and React 19](https://ui.shadcn.com/docs/tailwind-v4) · [Native Select source](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/native-select.tsx)

The browser validates the enabled rental option, arrival against the Jakarta civil date, duration, capacity, visitor name and optional notes. Editing clears the previous preview. WhatsApp click-to-chat requires eligible published inventory, the approved HTTPS origin, international recipient digits and `APARTMENT_WHATSAPP_VERIFIED=1`. The visitor sends manually from WhatsApp. The project has no inquiry transport or storage. [Deployment and operator confirmation](DEPLOYMENT.md)

| Gate | Local result |
|---|---|
| `pnpm run content`, `pnpm run lint`, `pnpm run typecheck` | All exited 0. The initial typecheck exposed that Velite strips verification flags after filtering. The handoff now resolves from the already eligible collection. |
| `pnpm run test:e2e` and `LUNAR_TEST_PRODUCTION=1 pnpm run test:e2e` | Each suite ran `pnpm run build` and used installed Chrome. Prototype passed 18 with one mode-specific skip. Production configuration passed 17 with two mode-specific skips. With an empty recipient it retained its empty inventory and excluded demo and draft records. |
| axe-core | Zero WCAG A/AA violations in the checked routes and themes at 390px, including visible errors in the apartment inquiry. |
| Playwright CLI | Checked title, image, CTA and validation focus at 320, 390, 768 and 1440px in both themes. All states fit the viewport and date controls measured 50–54px high. A 200% CSS zoom probe with longer Indonesian labels fit the viewport. Reduced motion showed a stationary title and zero-duration preview reveal. No console, page or HTTP errors in the matrix. |
| No JavaScript | The prototype suite opened the native inquiry disclosure and showed the JavaScript notice with the form hidden. The unit facts and navigation are server-rendered. |
| Isolated production handoff | A frozen-lockfile copy built with synthetic inventory and a fictional recipient. Local Playwright verified three images, facilities, enabled rental options, touch, exact decoded Unicode and newlines, and local-only preview on an alternate origin. It intercepted the single canonical WhatsApp navigation before network access. Separate loopback HTTP requests verified the canonical and alternate-host headers. |
| `pnpm audit --prod` and `pnpm audit` | Both exited 0 with zero known advisories. |

[Desktop detail](evidence/phase-06/detail-1440-dark.png) · [Mobile validation](evidence/phase-06/inquiry-390-light.png) · [200% CSS zoom and reduced motion](evidence/phase-06/zoom-reduced.png)

Impeccable could not initialize its external engine cache. Visual review used its written guidance and Playwright captures. The first isolated build attempts hit cross-drive module resolution and missing offline Tabler tarballs. A frozen install with the two missing tarballs completed the isolated Turbopack build. The production recipient, approved unit assets and rental terms, deployed-host checks and redacted history scan await release evidence.
