# Static publishing architecture

## Current starter

The root directories are `app/`, `components/` and `content/`. The `#velite` alias resolves to `.velite/`. YAML options/tags/categories, Markdown posts and MDX pages feed static params. The routes are `/`, `/[slug]` and `/posts/[slug]`. Velite copies compiled assets to `public/static/`. The MDX renderer evaluates trusted compiled code with the React JSX runtime, Image and Callout. Tailwind v4 runs through PostCSS. The theme provider and toggle already exist.

## Completed build integration

Post timestamps come from explicit updated frontmatter or the publication date. Legacy year-month-day timestamps without a time zone are interpreted as UTC. Next configuration awaits a strict Velite build in the build and dev phases. Dev also starts the content watcher. Start uses the completed production artifact.

## Proposed product architecture
1. Keep strict TypeScript, bundled module resolution and existing aliases. Add a small root-level `lib/` for the shared content selector, mode validation and pure inquiry builder when needed. Keep the standard Vercel Next deployment. A static-first site can use Next image optimization. A forced static export would require a separate image-loader decision.
2. The build-time policy now defaults to prototype, including when mode or origin are invalid. Production requires an approved HTTPS origin and, on Vercel, the production target. The future live inquiry additionally requires approved recipient digits and verified inventory. Bind indexability and routing to Vercel environment and host policy in [DEPLOYMENT](DEPLOYMENT.md). Only the public configuration needed by a client island reaches its bundle.
3. The [apartments collection](CONTENT.md) filters drafts and ineligible production records before compiling MDX or copying photos. The same generated records drive `/apartemen`, its static detail routes and their metadata. Unknown and excluded apartment slugs return 404. Related units and the full apartment UI remain future work.
4. Render the landing and detail content as Server Components. Use client state only for theme, interactive gallery controls and the form. Build the WhatsApp URL locally from unit data and approved configuration after validation. Prototype has a local confirmation/preview with no outgoing URL. No customer data crosses a project server.
5. Derive page metadata, social images and production sitemap from the same records and host config. Use local rights-cleared responsive images with intrinsic dimensions and appropriate sizes. Give the actual LCP photo priority when measurements justify it. Subset licensed fonts and load only the two necessary families and weights.

## Tooling decisions

Use the existing pnpm lockfile. Propose a Next-compatible ESLint flat config with a direct lint script and a minimal formatter only after reviewing the diff on existing source. Next build is a separate gate. Review whether Shiki and rehype-pretty-code still serve retained posts before removing them. Type/test tooling is currently under dependencies. Moving it requires a Vercel build-install check. Keep existing dependencies and bundler until a reviewed change solves a demonstrated problem.

Proof for accepting the build repair is a clean, Git-free copy in a directory containing spaces, a normal checkout, a deliberate invalid content fixture that fails before Next, a production build and a dev-watch edit. See [technical sources](RESEARCH.md).
