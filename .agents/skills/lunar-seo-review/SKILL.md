---
name: lunar-seo-review
description: Verify Lunar Property indexing, canonicals and offering discoverability on an identified prototype or approved production host.
---
Read docs/SEO.md and docs/DEPLOYMENT.md. Record the exact host, mode and scope. Use raw responses for indexing directives and links, then a browser for the rendered content. Use the SEO Audit or Web Quality guidance for a focused diagnosis.

1. Request the home page, an offering, a missing slug, robots.txt and sitemap.xml. Inspect status, response headers and HTML head. Include a draft URL when testing production fixtures.
2. On a prototype, verify noindex on every sampled HTML route, no conflicting crawler block that hides the directive, and no demo sitemap entries. On production, verify the canonical host, self-canonical approved pages, crawlable internal links and only eligible sitemap URLs.
3. Compare visible facts to rendered metadata and any JSON-LD. Trace image descriptions and breadcrumbs to actual unit content.

Report route-by-route evidence and missing checks. Indexing approval requires correct directives on the deployed host. A local build cannot verify deployment headers, actual search inclusion, rich results or AI citations.
