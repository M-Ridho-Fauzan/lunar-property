# Static publishing architecture

Lunar uses the root Next.js App Router, TypeScript, Velite and local content. Each build uses one publication mode. Next prerenders the pages and serves them with optimized image delivery. The application has no database, customer API or server-side inquiry processing. Use the standard Next deployment target so the built-in image optimizer remains available.

```text
app/                      routes, root shell, SEO endpoints, CSS, bundled brand assets
  apartemen/              catalog and one static route per eligible apartment
  [slug]/                 top-level MDX page
  posts/[slug]/           Markdown editorial detail
  prototype/inquiry/      local-only inquiry fixture
components/               route composition, shared UI, client interaction
  layout/                 shared header and footer
  ui/                     local component primitives
content/                  trusted YAML, Markdown, MDX, and referenced source media
lib/                      site settings, policy, schemas, selectors, inquiry and metadata
public/fonts/             self-hosted WOFF2 fonts and licenses
tests/                    Playwright unit assertions and browser integration tests
docs/                     maintained contracts, release evidence and owner decision register
.agents/skills/           distributed Lunar workflows and local agent skills
.velite/                  generated collection data and TypeScript exports
public/static/            generated, hashed content media
.next/                    Next production or development output
```

## Routes and shell

| Path | Responsibility and dependencies | Reuse and change point |
|---|---|---|
| `app/layout.tsx` | Document language and root robots metadata, font preloads, early theme setup, primary navigation, main landmark and footer. Reads site settings and publication state. | Reuse the shell. Update language, font declarations and shared chrome with the project identity. |
| `app/page.tsx` | Landing hero, nightly stay search, featured eligible apartments and links to eligible posts. Projects only the search fields needed by the browser. | Replace business copy, imagery and search when adapting to a different domain. |
| `app/apartemen/page.tsx`, `app/apartemen/[slug]/page.tsx` | Catalog and detail. Details use eligible Velite records for static params, metadata, facts, gallery, MDX and inquiry options. The first catalog cover and detail cover receive eager image priority. | Replace or rename both route folders and the configured base path together when changing domains. |
| `app/[slug]/page.tsx`, `app/posts/[slug]/page.tsx` | Static editorial routes render published MDX or generated Markdown HTML. Each creates metadata from its record. | Reuse for trusted editorial content. Reserve fixed route names in the relevant Velite slug schema. |
| `app/prototype/inquiry/` | Local preview fixture. Its page returns 404 in production mode. | Adapt for your own safe preview or remove the fixture, its navigation and related tests together. |
| `app/not-found.tsx` | Shared 404 view with a route back to the home page. App Router handles the status and noindex behavior. | Reuse and test with direct unknown and excluded URLs. |
| `app/robots.ts`, `app/sitemap.ts`, `lib/seo.ts` | Head metadata and static discovery endpoints share the eligibility decision and configured origin. | Reuse the metadata function. Adjust route membership when adding or replacing routes. See [SEO](SEO.md). |
| `app/globals.css`, `app/hero-assets.ts`, `app/*.webp`, `app/favicon.ico`, `app/apple-icon.png` | Style tokens, component classes and responsive motion. The hero asset module resolves responsive theme-specific image candidates. Remaining colocated assets include the identity and artwork. | Keep the CSS and image delivery approach where useful. Review and replace brand assets and icons with licensed equivalents. `moonlit-facade.webp` has no current import. |

## Component boundaries

| Path | Responsibility and dependencies | Reuse and change point |
|---|---|---|
| `components/layout/site-header.tsx`, `site-footer.tsx` | Server-rendered chrome. Header derives available links from the same published page records; footer reads public links. | Replace branding and navigation with the site configuration. |
| `components/mdx-content.tsx`, `callout.tsx` | Server-side compiled MDX evaluation with React JSX runtime and registered Image and Callout components. | Extend the component map for reviewed authoring needs. Keep content authoring trusted. |
| `components/media-figure.tsx`, `gallery-image-dialog.tsx` | Next Image with intrinsic dimensions, contextual sizes, alt and credit. Gallery enhances regular image links with a native client dialog and restores focus on close. | Reuse with licensed media, context-specific sizes and reserved layout. |
| `components/hero-art.tsx`, `theme-appearance.tsx`, `mode-toggle.tsx` | Hero images render on the server. Client theme components synchronize palette and artwork with the next-themes provider. | Reuse the initialization order and reduced-motion behavior when retaining a dual-image hero. |
| `components/apartment-list.tsx`, `rental-options.tsx` | Server-rendered offering and price-basis display from the apartment schema. | Replace with the new domain's catalog presentation. |
| `components/stay-search.tsx`, `stay-calendar.tsx` | Client-side date range and guest selection, floating dock on compatible screens and in-memory matching of eligible nightly options. | Keep only if the next domain needs these same stay semantics. |
| `components/apartment-inquiry.tsx`, `float-cta-widget.tsx` | Client inquiry validation, local preview and disclosure focus. The CTA yields to the form when it opens. | Replace the contact flow and update policy/test coverage together when changing domains. |
| `components/ui/native-select.tsx`, `lib/utils.ts` | Local native-select wrapper and its class joiner. Registry settings live in `components.json`. | Reuse with local tokens. Review dependencies and classes before adopting more registry components. |

## Content and generated artifacts

| Path | Responsibility and dependencies | Reuse and change point |
|---|---|---|
| `velite.config.ts` | Maps YAML, Markdown and MDX to typed collections. Runs the publication prefilter before processing route content, sets derived permalinks, canonicalizes post dates, creates editorial taxonomy counts and configures the high-contrast Shiki theme through rehype-pretty-code. | Reuse the build contract. Update patterns, slug namespaces, schemas and the prepare function together to change the content model. |
| `content/apartments/`, `lib/apartment-schema.ts` | MDX records and gallery media with location, capacity, rental options and optional SEO fields. | Lunar domain and fixtures. Replace when there is a new business model. |
| `content/pages/`, `content/posts/` | MDX static pages and Markdown editorial demos plus isolated publication-safety fixtures. | Keep the schema and fixtures if useful. Replace public copy and media. |
| `content/options/index.yml`, `content/categories/`, `content/tags/index.yml` | Starter options schema, supplied taxonomy and derived post counts. These have no current UI route or Lunar site settings role. | Retain when editorial modeling is useful. Verify prepare logic, generated outputs and tests before removing collections. |
| `lib/content.ts` | Typed read layer for the generated `#velite` alias. Exposes published arrays and slug lookups to routes and metadata. | Reuse the pattern. Update selectors and all consumers on collection changes. |
| `lib/site-config.ts`, `lib/site-policy.ts`, `lib/apartment-inquiry.ts` | Site settings hold public identity, language, local time and paths. Policy validates build inputs and publication flags. Inquiry helpers implement civil dates, input validation and single-encoded handoff. | Configure identity and eligible hosts. Adapt the domain-specific validation and destination when changing integrations. |
| `.velite/`, `public/static/` | Velite writes JSON, declarations and compiled MDX/HTML data under `.velite`. Referenced eligible media is copied to hashed paths under `public/static`. `clean: true` prunes stale generated media. | Generated and ignored. Edit source and rebuild. Keep confidential files outside all processed inputs and out of public assets. |

The lifecycle runs from source file and colocated media through the Velite collection pattern, policy filter, eligible schema validation, compilation and asset copying. The generated alias feeds the selector. The route uses that selector to generate params, head metadata and static HTML. Client components receive the fields necessary for interaction. A disallowed record is excluded before its document or media is processed. Options and taxonomy use separate starter schemas, so their own media needs a rights review.

## Runtime boundaries

- `next-themes` sets the initial theme attribute in the document. `ThemeAppearance` mirrors the committed theme into the CSS class before paint. The home script preloads the selected responsive hero. On a theme change, the incoming image decodes before the linear 520 ms document crossfade. Reduced motion and browsers without native View Transition use an immediate visual commit once the image is prepared.
- `app/globals.css` uses Tailwind v4 with typography, semantic variables and component-level CSS. Shared classes cover readable widths, fields, focus, surfaces and typography. Font files in `public/fonts/` are preloaded by the shell and use swap. Keep licenses with copies and check language coverage when replacing them.
- Build-time `SITE_MODE`, `SITE_ORIGIN` and Vercel target settings determine the publication set. Temporary and alternate hosts receive `X-Robots-Tag`. Production drafts, demos and unverified route records are excluded before rendering. The browser holds inquiry data in memory and checks the configured HTTPS origin before enabling the manually sent WhatsApp handoff. See [deployment](DEPLOYMENT.md).
- MDX evaluates compiled code on the server and Markdown renders generated HTML. Review authors and source dependencies. No customer data enters this pipeline. [Security boundaries](SECURITY.md)

## Development and validation

| Path | Responsibility and change point |
|---|---|
| `package.json`, `pnpm-lock.yaml` | Scripts, dependency versions and overrides. Review locked versions and matching upstream documentation before modifying APIs or dependencies. |
| `next.config.ts` | Awaits strict clean Velite generation during dev/build. Dev enables the watcher. Workers inherit `VELITE_STARTED`; leave it unset in developer and deployment environments. Applies the host-level indexing header. |
| `tsconfig.json`, `next-env.d.ts` | Strict no-emit TypeScript, bundled resolution and app/generated aliases. Next generates the declaration file and route types. |
| `postcss.config.js`, `eslint.config.mjs` | Tailwind CSS processing and version-matched Next/TypeScript lint rules. Review generated directory ignores if outputs move. |
| `playwright.config.ts`, `tests/` | Starts an isolated loopback build in the chosen mode. Tests cover policy, schema, generated safety fixtures, local inquiry, gallery, themes and stay search. Keep negative fixtures with their checks. |
| `.gitignore` | Keeps generated, environment and private local paths out of ordinary untracked staging. Template distribution uses its own reviewed copy list because Git still tracks some historical source material. |
| `.next/`, `test-results/`, `playwright-report/`, `.playwright-cli/`, `.playwright/` | Local build, test and exploratory artifacts. Exclude them from source copies. |
| `docs/`, `AGENTS.md`, `skills-lock.json`, `.vscode/` | Project contracts, quality evidence and local development guidance. Keep private PDFs and assets outside any shared template. |

Run `pnpm run dev` to compile and watch content. In a clean checkout, `pnpm run content` generates the content alias. Run Next dev or build before standalone type checking so `next-env.d.ts` also exists for the static image imports. `pnpm run build` generates content before Next prerenders static routes. `pnpm start` serves that artifact. Run the two browser modes sequentially since their output and port are shared. See [testing](TESTING.md), [content](CONTENT.md) and the [starter guide](TEMPLATE_GUIDE.md).
