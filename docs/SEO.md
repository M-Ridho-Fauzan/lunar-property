# Search and discovery

## Build behavior

| Build condition | HTML and response headers | Discovery |
|---|---|---|
| Prototype or invalid production settings | Root robots meta and response header carry `noindex`. | Crawler access remains allowed. Sitemap serves an empty URL set and robots omits its location. Page titles and descriptions are available without an official domain. |
| Production mode with zero eligible content | Root robots meta carries `noindex`. Alternate hosts also receive the response header. | Sitemap stays empty. Pages omit canonical and social URL metadata. |
| Production mode with eligible content | The configured host is exempt from the host-level response header. Any alternate host retains it. | Each eligible route emits an absolute self-canonical and Open Graph and Twitter metadata. The sitemap and robots reference the official host. |

The root layout owns the shared robots directive. Each page generates its own title and description. Pages have an optional `description`; posts may override the default title and description with their `meta` fields. Apartment detail uses its SEO description when supplied and can describe the published room type, building, city and capacity as a fallback. Production apartment previews use the published cover and recorded alt. Editorial posts can use their approved cover. Routes without a selected image use a text-level preview. Keep example content and images excluded until verified.

`lib/seo.ts` shares the indexing decision and canonical origin with the layout, sitemap and robots. Sitemap membership comes from the same eligible collection arrays as direct routes and navigation. It includes home, the catalog when apartments exist, and eligible content permalinks. It omits prototype inquiry, drafts, demos and unknown slugs. A sitemap URL supplies discovery. Inclusion in search depends on the crawler. [Next.js 16.4.6 metadata reference](https://github.com/vercel/next.js/blob/v16.4.6/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx) · [Next.js sitemap convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)

The English prototype uses descriptive links and one primary heading on the sampled routes. The apartment detail links back to the catalog. The shared 404 includes a route home. No business or accommodation structured data is present. The artwork stays illustrative, and photo alt comes from the content record.

## Production acceptance

- Obtain explicit approval for production configuration and indexing. Confirm language, factual identity, terms, property assets and contact in [owner decisions](OPEN-QUESTIONS.md). Confirm the approved HTTPS origin and environment in [deployment](DEPLOYMENT.md).
- Inspect actual official and alternate-host responses for the home page, catalog, detail, editorial pages, 404, `robots.txt` and `sitemap.xml`. Compare self-canonicals and social images with eligible content and confirm the image URLs are fetchable.
- Use unique descriptive titles, descriptions, real image alt and approved crawlable links to every offering. Keep breadcrumbs aligned with visible navigation. Add structured data only after facts and eligibility are verified. Avoid inferred prices, reviews, availability and statistics.
- Confirm the favicon and touch icon load from their stable routes. Search Console, crawl coverage, rich results and field performance require an approved site. [Google noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) ? [Google favicon guidelines](https://developers.google.com/search/docs/appearance/favicon-in-search)

See [Phase 07 QA](QA_REPORT.md) for the local matrix and remaining verification.
