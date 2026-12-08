# Search and discovery

## Current baseline

The English landing page and apartment catalog have distinct titles and descriptions. Both render eligible unit details and descriptive internal links in the initial HTML. Apartment detail metadata comes from the same Velite record. The prototype sends noindex in HTML and response headers and allows crawling in robots.txt. Local builds expose no sitemap. Production canonicals, structured data and sitemap eligibility require approved inventory and an official origin.

## Production acceptance

- Render the approved site language, one descriptive main heading, visible unit facts, unique title and description, absolute self-canonical and social preview from the verified record. Use the same approved origin everywhere.
- Link from the landing/listing to each detail through descriptive HTML anchors, and back to relevant offerings. A crawler must read useful details without operating a form. Serve genuine 404 responses for excluded or unknown slugs.
- Include only approved indexable canonical URLs in the sitemap. Set modification dates only from meaningful changes. Check response headers and source HTML on the deployed host.
- Use verified identity and breadcrumbs where appropriate. Any accommodation markup must match the visible unit and actual eligibility. Google vacation-rental integration has specific prerequisites. Defer it until eligibility is confirmed. Omit invented reviews, availability and offers.
- Use descriptive image filenames, dimensions, captions when useful and meaningful alt. Label location-based pages only when actual inventory supports distinct useful content. Confirm Google Business Profile eligibility and consistent business details before listing.
- Treat Indonesian combinations of duration, building, locality, room type and capacity as intent hypotheses. See [research](RESEARCH.md) for observed examples. Useful visible answers about per-unit terms and operations also support AI discovery. Search Console, field CWV and referral measurement require an approved site and sufficient data.

For the prototype, apply the host and mode checks in [deployment](DEPLOYMENT.md). A crawler must be able to read noindex. Track qualified inquiry clicks only if analytics is approved. A click alone provides no evidence of a sent message or reservation.

The App Router serves the square Lunar mark at `/favicon.ico` with 16, 32 and 64 px entries. Its URL should stay stable across releases. `app/apple-icon.png` supplies the 180 px Apple touch icon. Check favicon fetching on the official host when indexing is approved. [Google favicon guidelines](https://developers.google.com/search/docs/appearance/favicon-in-search)
