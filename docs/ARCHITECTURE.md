# Static publishing architecture

## Current starter

The root directories are `app/`, `components/` and `content/`. The `#velite` alias resolves to `.velite/`. YAML options/tags/categories, Markdown posts and MDX pages feed static params. The routes are `/`, `/[slug]` and `/posts/[slug]`. Velite copies compiled assets to `public/static/`. The MDX renderer evaluates trusted compiled code with the React JSX runtime, Image and Callout. Tailwind v4 runs through PostCSS. The theme provider and toggle already exist.

## Completed build integration

Post timestamps come from explicit updated frontmatter or the publication date. Legacy year-month-day timestamps without a time zone are interpreted as UTC. Next configuration awaits a strict Velite build in the build and dev phases. Dev also starts the content watcher. Start uses the completed production artifact.

## Proposed product architecture
1. Keep strict TypeScript, bundled module resolution and existing aliases. Add a small root-level `lib/` for the shared content selector, mode validation and pure inquiry builder when needed. Keep the standard Vercel Next deployment. A static-first site can use Next image optimization. A forced static export would require a separate image-loader decision.
2. The build-time policy defaults to prototype, including when mode or origin are invalid. Production requires an approved HTTPS origin and, on Vercel, the production target. Phase 06 resolves the verified recipient from build configuration after publication eligibility. The client can create a handoff link only on the configured HTTPS origin. See [DEPLOYMENT](DEPLOYMENT.md).
3. The [apartments collection](CONTENT.md) filters drafts and ineligible production records before compiling MDX or copying photos. The same generated records drive `/apartemen`, its static detail routes and their metadata. Unknown and excluded apartment slugs return 404. The detail gallery, facts, facilities and rental terms render as Server Components.
4. The apartment inquiry uses a client component. It validates the arrival date in `Asia/Jakarta`, the rental option, duration, guest count, name and optional notes. The browser holds the draft and builds the WhatsApp URL after validation. Prototype only renders a local preview. No customer data crosses a project server.
5. Derive page metadata, social images and production sitemap from the same records and host config. Use local rights-cleared responsive images with intrinsic dimensions and appropriate sizes. Give the actual LCP photo priority when measurements justify it. Subset licensed fonts and load only the two necessary families and weights.

## Public site settings

Edit [lib/site-config.ts](../lib/site-config.ts) for the brand, homepage metadata, navigation labels, theme default, display locales, and local date settings. Use the configured catalog base path in both page links and Velite permalinks. A path change also requires updating the App Router folder and reviewing redirects. The Velite `options` collection contains unused starter content and does not configure the Lunar UI.

The preview URL in site settings is informational. Production origin and verified WhatsApp contact remain deployment settings enforced by `lib/site-policy.ts`. Apartment-specific facts and metadata remain in their respective content records.

## Tooling decisions

Use the existing pnpm lockfile. Propose a Next-compatible ESLint flat config with a direct lint script and a minimal formatter only after reviewing the diff on existing source. Next build is a separate gate. Review whether Shiki and rehype-pretty-code still serve retained posts before removing them. Type/test tooling is currently under dependencies. Moving it requires a Vercel build-install check. Keep existing dependencies and bundler until a reviewed change solves a demonstrated problem.

Proof for accepting the build repair is a clean, Git-free copy in a directory containing spaces, a normal checkout, a deliberate invalid content fixture that fails before Next, a production build and a dev-watch edit. See [technical sources](RESEARCH.md).

Phase 06 adopts the shadcn/ui Native Select source for rental options using Tabler and Lunar field styles. `components.json` points to the existing CSS-first Tailwind v4 setup and root aliases. The local class joiner covers the classes used by this component. Review each future registry addition for its own dependencies and theme requirements. [shadcn/ui Tailwind v4](https://ui.shadcn.com/docs/tailwind-v4) · [components.json](https://ui.shadcn.com/docs/components-json)
