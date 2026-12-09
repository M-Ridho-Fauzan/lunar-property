# Apartment publishing contract

## Collections and authoring

| Collection | Source and output |
|---|---|
| Pages | `content/pages/**/*.mdx` supplies the root slug, title, optional description and compiled MDX body. |
| Posts | `content/posts/**/*.md` supplies the editorial slug, publication dates, optional cover and description, compiled HTML, excerpt, table of contents and taxonomy references. Frontmatter `meta.title` and `meta.description` can override search metadata. |
| Apartments | `content/apartments/**/*.mdx` supplies the typed property facts, rental options, images, optional SEO fields and compiled MDX body. |
| Options | `content/options/index.yml` supplies retained starter settings. Lunar identity and navigation use `lib/site-config.ts`. |
| Categories and tags | YAML provides starter taxonomy. The prepare phase counts eligible posts and derives missing names. There are no taxonomy routes. |

Routes supply the page H1. Start subsections at H2 and nest them in order. Supply a description for each page intended for search and use approved image alt, crop and credit. Give inline Next images an appropriate `sizes` value. Prefer local media with playback controls and explicit user initiation. Run `pnpm run content` and inspect generated data and asset names before testing HTML. See the [content lifecycle](ARCHITECTURE.md#content-and-generated-artifacts) and [collection migration guide](TEMPLATE_GUIDE.md#content-and-route-changes).

## Publication policy

Velite supports pages, posts, options, categories and tags. Pages and posts share a publication gate before MDX, Markdown and public asset processing. Set `draft: true` to exclude a record in both modes. Production also requires `verified: true`, reserved for owner-approved public content. Existing starter records default to unverified and appear only in the labeled prototype. Listing, metadata, taxonomy counts and static parameters use those filtered collections.

Add apartment MDX under `content/apartments/<slug>/index.mdx`. Store referenced photos alongside the record or in its subfolders. The collection feeds `/apartemen` and `/apartemen/<slug>`. The sample studio uses a labeled AI-generated interior study. The excluded draft uses a color square. The six offerings from the owner PDF still require verification.

Use `draft: true` to keep incomplete work outside generated records and public media in both modes. Mark synthetic records `demo: true`. Even if someone sets `verified: true` on a demo, production excludes it. Production requires `verified: true`, an eligible site mode and an owner-approved global `APARTMENT_WHATSAPP_RECIPIENT` set at build time as 7–15 international digits without a plus sign. The recipient stays outside Velite output. The [deployment policy](DEPLOYMENT.md) describes the separate handoff gate.

| Field group | Publishing rule |
|---|---|
| Identity | Stable unique slug and human-readable title. Keep editorial status, verification evidence and approval date distinct. Keep private evidence outside the public export. |
| Location and occupancy | Use owner-approved city/building and permitted address precision. Positive area, positive integer capacity, factual room type and amenities. Omit optional unknowns. |
| Rental options | Stable IDs unique per unit, unit of duration, positive integer min/max and enabled state. Require max ≥ min. Accept only approved modes for this unit. |
| Prices | Store an approved amount, currency and rental basis together. A missing amount renders approved inquiry wording or is omitted. Never turn an unknown into zero or calculate monthly rates from nightly samples. |
| Media | Use locally owned/licensed assets, verified paths, dimensions, descriptive Indonesian alt where appropriate, and required credits. Keep a private rights record. |
| Editorial | Trusted MDX prose plus optional unique SEO title/description. Render the reusable inquiry outside the MDX body. Exclude personal guest data and unsupported testimonials. |

The current schema uses `location.city`, `location.building`, optional `location.address`, `roomType`, `areaSqm`, `maxGuests`, optional `amenities`, and at least one `images` entry with `image`, `alt` and optional `credit`. Each `rentalOptions` entry has `id`, `label`, `unit` (hour, night, day or month), `minDuration`, `maxDuration`, `enabled` and optional `price.amount` and `price.currency`. The option unit is the price basis. An enabled option and unique IDs are required. Use optional `seo.title` and `seo.description` for metadata.

Author from owner evidence, review facts and photo rights, compile Velite, inspect the generated record, check preview and obtain approval before production. Changing a public slug requires an approved redirect. A published production offering must be verified, have appropriate images and at least one supported inquiry option and resolve an approved contact. If contacts may vary per unit, resolve a reviewed config ID. Never accept the recipient from form input.

Prototype fixtures need an explicit demo label on listing and detail. Separate them during generation or filter them before every production consumer, including direct lookup, related listings, params, metadata, structured data and sitemap. A direct request for an excluded slug must return 404. Validate required records and expected counts even if a generator emits warnings. Keep drafts and private assets outside public asset output when confidentiality matters.
