# Deployment policy

The current starter has no verified Lunar deployment or mode enforcement. The following gates apply before publishing.

| Target | Required behavior | Evidence |
|---|---|---|
| Local and temporary Vercel prototype | Default to prototype. Label demo records, suppress live WhatsApp hrefs, disable analytics and emit noindex on every HTML response. Keep public pages crawlable enough to see noindex. Exclude demo URLs from sitemaps. | Inspect raw HTTP headers, HTML head, rendered anchors and sitemap on the actual temporary host, including a deployment built in production mode. |
| Approved production | Use a separately approved production deployment and official HTTPS host. Require reviewed facts, property assets, public policies and verified recipient. Index only canonical published records. | Check final origin after redirects, canonical, social metadata, sitemap, robots, direct draft/unknown 404 and a locally intercepted handoff. Record owner sign-off. |
| Alternate hosts and rollback | Temporary hosts retain noindex or redirect to the approved host as appropriate. Protect sensitive previews with Vercel access controls. | Request the same paths on the preview alias, generated deployment URL and official alias. Confirm a rollback restores the intended mode, content and recipient together. |

Proposed config separates explicit site mode from NODE_ENV. A Vercel production build on a temporary domain is still a prototype. For static HTML, host-specific response headers, access protection or redirects must cover deployment aliases that share the same build. Do not enable indexing globally in an artifact served unguarded on multiple hosts.

Use Git-based deploy after the source checkout and project ownership are confirmed. Record tested revision, build outputs, aliases, mode and rollback target. Review private PDF handling before committing. No deployment, account connection or DNS change occurred during the foundation audit. [Vercel deployment protection](https://vercel.com/docs/deployment-protection)
