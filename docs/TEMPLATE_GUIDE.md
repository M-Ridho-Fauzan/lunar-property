# Use this repository as a starter

Use a reviewed source copy to adapt the working static-first reference to a different domain. The reference includes a property schema, two theme scenes and a local inquiry journey.

## Prepare a clean source copy

1. Create an empty directory outside the original working tree. Use `git ls-files --cached` as a path inventory and add only individually reviewed new source paths from `git status --short`. Read from the current working tree when copying approved uncommitted changes. A clone brings the source history. An archive of a commit includes the private files tracked at that revision.
2. Copy the reviewed `app/`, `components/`, `content/`, `lib/`, `tests/` and licensed `public/fonts/` files. Include the root package manifest, pnpm lockfile and Next, Velite, TypeScript, PostCSS, ESLint and Playwright configuration. Keep `components.json` and the reusable ignore rules if relevant. Start documentation from `README.md`, `AGENTS.md`, architecture, content and testing. Reword Lunar-specific instructions and copy only the reviewed documents they still link to. Keep the historical study and its screenshots in the Lunar handoff.
3. Exclude `.git`, `docs/preferences/`, `docs/BRAND_CONTENT.md`, `assets-local/`, `catatan.md`, machine-specific settings, private agent notes, real environment files and credentials. Exclude installed packages, local package stores, generated data, copied build assets, logs, traces and test reports. Treat `.gitignore` as a staging rule and review the selected files separately. [Distribution findings](SECURITY.md#template-distribution-review)
4. Before sharing the copy, confirm source redistribution permission, replace or clear Lunar artwork and media with verified rights, remove personal identity and example contact channels, and review file names, links and contents. Keep the font notices alongside the font binaries. The 12-byte editorial attachment is a synthetic fixture. Keep it with its checks or replace the document and fixture together.
5. Validate the copy with the frozen lockfile and prototype settings. Initialize its independent history with `git init` only after reviewing the copy and its ignore rules. Run `git status --short --untracked-files=all` before staging to inspect what the new repository would include.

## Start local development

1. Use Node.js 22 and pnpm 10. The Phase 07 environment used Node.js 22.14.0 and pnpm 10.14.0. Keep the lockfile and run `pnpm install --frozen-lockfile` from the new project root.
2. Set the new package name in `package.json` and edit `lib/site-config.ts` for the name, author, language, homepage description, paths, navigation, local time zone and public links. Remove the reference preview URL or replace it with the new project's preview address. Keep origin and contact values in deployment settings. Review example author and social links in `content/options/index.yml` if you retain that collection.
3. Leave `SITE_MODE`, `SITE_ORIGIN`, `APARTMENT_WHATSAPP_RECIPIENT` and `APARTMENT_WHATSAPP_VERIFIED` unset for development. Do not set `VELITE_STARTED`; the integration controls it. Run `pnpm run dev` and open the loopback address printed by Next.
4. Replace the home copy and the navigation-linked MDX pages early. Use local, rights-cleared images, mark mock records `demo: true` and keep draft proof files available for regression testing.

## Identity, styles and assets

- Update the header wordmark import and accessible name in `components/layout/site-header.tsx`, browser mark in `app/favicon.ico` and touch icon in `app/apple-icon.png`. Update the footer and any hardcoded business copy in routes and domain components.
- Set typography, palette and semantic tokens in `app/globals.css`. If replacing the fonts, update both the font-face sources and preloads in `app/layout.tsx`. Keep the new license files and confirm coverage for the intended language.
- Keep `next-themes`, the pre-paint class sync and the reduced-motion path when preserving the theme behavior. For a dual-art hero, substitute the two colocated assets and update `app/hero-assets.ts`. Test matching crop, selected-asset preload, failed image preparation, reduced motion and rapid switching.
- Change route folders and `siteConfig.routes` together. Update Velite permalinks, reserved slugs and route assertions. Plan redirects before changing any already-published URL.

## Content and route changes

1. Pick a content root in `velite.config.ts`. Its current root is `content/`, with media beside the record that uses it. Keep `.velite`, `public/static`, the public prefix and the TypeScript alias synchronized if moving generated output.
2. Add a collection by defining its name, file pattern and schema and registering it in `collections`. Copy the existing pages or apartments collection pattern for public content. Check the outer publication gate before any image, file, Markdown or MDX schema runs. Define stable slugs and derive each permalink in the schema transform.
3. Migrate content in the same change as the schema. For existing collections, keep new attributes optional or specify intentional defaults until all editable records are migrated. Check counts, old dates and required media with `pnpm run content`, and inspect the generated JSON and public asset names.
4. Add the new published collection to `lib/content.ts` with typed selectors. In its route, use eligible records for static params, direct lookup, metadata and internal links. Use `notFound()` for excluded or unknown slugs. Include the new route in `lib/seo.ts` only if it is intended for approved discovery.
5. Add reusable components in `components/`, with small primitives in `components/ui/`. Keep document rendering and data lookup in Server Components. Use client components for interactions and pass only the fields they require. Review the MDX component registry before exposing a component to trusted authors.
6. Update publication, content and browser tests when changing collections. Cover a legacy record, invalid record, draft route and draft attachment, eligible route, empty collection and stable permalink. Open both themes at narrow, tablet and desktop widths.

## Customization boundaries

| Action | Paths and acceptance |
|---|---|
| KEEP | Root App Router, TypeScript and lockfile, the Velite build-before-Next integration, generated output handling, trusted MDX, responsive image helper, semantic tokens, content exclusion before assets, lint and Playwright structure. |
| CONFIGURE | Package and public identity, locales, time zone, navigation, route paths, font and design tokens, metadata titles/descriptions, eligible SEO routes and build environment. |
| REPLACE | Lunar wordmark/icons/hero, apartment content and photos, business claims, static page copy, contact details and any property-specific UI the new project needs to model differently. |
| EXCLUDE | Private owner material, local config, original Git history, unapproved source and assets, generated media, caches and artifacts. See the source-copy procedure above. |
| VERIFY | Frozen install from a clean folder, content generation, lint, types, static build, smoke tests, docs links and prototype publication safety. For release, also run the approved host and handoff checks below. |

When changing the business domain, update the associated components, routes, settings and tests together. Remove the WhatsApp recipient gate with the Lunar inquiry flow or replace it with the new domain's approved contact behavior. Keep the host policy, draft/demo exclusions and equivalent regression coverage for excluded routes and assets. Keep customer data outside the build and content pipeline.

## Final validation

Run the normal commands from the copied directory. Install Playwright Chromium with `pnpm exec playwright install chromium` or use the installed Chrome channel as described in [Testing](TESTING.md). The Playwright configuration runs `pnpm run build` and starts a local production artifact with prototype settings by default. In PowerShell, use these commands to reproduce the isolated prototype smoke.

```powershell
pnpm install --frozen-lockfile
pnpm run content
pnpm run lint
$env:PLAYWRIGHT_CHROMIUM_CHANNEL = 'chrome'
pnpm run test:e2e --grep 'publication excludes drafts|drafts leave no generated|configured production host|landing and catalog lead|delayed hero|static landing and catalog'
pnpm run typecheck
```

The smoke build generates `next-env.d.ts` before the standalone typecheck. If you run the gates without Playwright, use `pnpm run build` before `pnpm run typecheck`. For an empty pnpm store, append `--store-dir <new-empty-directory>` to the install command and place the store outside the new repository. An internal verification copy may retain the current mock fixtures and assets to exercise the existing tests. Apply the distribution rules before sharing or starting from that copy.

- [ ] Replace public mock copy, demo photos, nav entries and metadata with approved content. Record rights and fact verification outside the published files.
- [ ] Run `pnpm run content`, `pnpm run lint`, `pnpm run build`, `pnpm run typecheck` and the applicable Playwright suites from [Testing](TESTING.md). Verify compiled HTML, assets, unknown routes, draft isolation in both modes and no external message submission.
- [ ] Confirm prototype noindex meta and headers, crawlable robots and an empty sitemap. Test inactive policy states and alternate hosts. See [SEO](SEO.md).
- [ ] For production, obtain owner approval for the official host, product facts, social images, policies and contact. Check a loopback production-mode build with synthetic records before reviewing the actual host.
- [ ] Check HTTPS redirects, official self-canonicals, sitemap URLs, robots, protected hosts, handoff behavior and rollback on the approved deployment. Record sign-off and evidence in [Readiness](READINESS-CHECKLIST.md).
