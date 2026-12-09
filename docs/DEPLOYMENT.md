# Deployment policy

The local implementation validates site mode at build time. A live Lunar deployment still requires the host checks below.

| Target | Required behavior | Evidence |
|---|---|---|
| Local and temporary Vercel prototype | Default to prototype. Label demo records, suppress live WhatsApp hrefs, disable analytics and emit noindex on every HTML response. Keep public pages crawlable enough to see noindex. Exclude demo URLs from sitemaps. | Inspect raw HTTP headers, HTML head, rendered anchors and sitemap on the actual temporary host, including a deployment built in production mode. |
| Approved production | Use a separately approved production deployment and official HTTPS host. Require reviewed facts, property assets, public policies and verified recipient. Index only canonical published records. | Check final origin after redirects, canonical, social metadata, sitemap, robots, direct draft/unknown 404 and a locally intercepted handoff. Record owner sign-off. |
| Alternate hosts and rollback | Temporary hosts retain noindex or redirect to the approved host as appropriate. Protect sensitive previews with Vercel access controls. | Request the same paths on the preview alias, generated deployment URL and official alias. Confirm a rollback restores the intended mode, content and recipient together. |

The default is prototype even in a Next.js production build. Opt in with `SITE_MODE=production` and an owner-approved `SITE_ORIGIN` containing a bare HTTPS custom-domain origin. Missing or invalid settings select prototype. A Vercel deployment also requires the production target. Use the Vercel system environment variables and keep production settings scoped to that target.

Prototype HTML carries a robots meta directive and all prototype responses carry `X-Robots-Tag: noindex`. A production artifact applies the same header to every incoming host except the exact configured hostname. The starter remains noindex on the canonical hostname while it has zero verified records. The synthetic inquiry route exists in prototype and only previews the text locally.

The static sitemap is empty and unadvertised in prototype or production mode with no eligible content. With eligible production content, robots advertises the official sitemap and eligible pages emit official canonical and social URLs. Verify the official and alternate host responses before indexing. See [SEO](SEO.md).

Set `APARTMENT_WHATSAPP_RECIPIENT` to the approved international digits after the operator confirms the account. Set `APARTMENT_WHATSAPP_VERIFIED=1` only after recording that confirmation. Keep both build settings scoped to the approved production target and rebuild if either changes. The visitor gets a link after validating and reviewing the local preview on the exact approved HTTPS origin. The visitor presses Send in WhatsApp. Other origins and unconfirmed contact settings give a local preview. [WhatsApp click to chat](https://faq.whatsapp.com/5913398998672934/)

Both rules and content are generated at build time. Make mode or hostname changes with a rebuild. Validate the official alias, each temporary alias and the generated Vercel URL using actual responses before publishing. Public noindex is an indexing control. Use deployment protection for private material.

Use Git-based deploy after the source checkout and project ownership are confirmed. Record tested revision, build outputs, aliases, mode and rollback target. Review private PDF handling before committing. No deployment, account connection or DNS change occurred during the foundation audit. [Vercel deployment protection](https://vercel.com/docs/deployment-protection)
