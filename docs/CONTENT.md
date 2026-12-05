# Apartment publishing contract

The active Velite configuration accepts pages, posts, options, categories and tags. It has no apartments collection. The contract below is proposed for a future implementation. The six units in the printed owner prototype are sample records.

| Field group | Publishing rule |
|---|---|
| Identity | Stable unique slug and human-readable title. Keep editorial status, verification evidence and approval date distinct. Keep private evidence outside the public export. |
| Location and occupancy | Use owner-approved city/building and permitted address precision. Positive area, positive integer capacity, factual room type and amenities. Omit optional unknowns. |
| Rental options | Stable IDs unique per unit, unit of duration, positive integer min/max and enabled state. Require max ≥ min. Accept only approved modes for this unit. |
| Prices | Store an approved amount, currency and rental basis together. A missing amount renders approved inquiry wording or is omitted. Never turn an unknown into zero or calculate monthly rates from nightly samples. |
| Media | Use locally owned/licensed assets, verified paths, dimensions, descriptive Indonesian alt where appropriate, and required credits. Keep a private rights record. |
| Editorial | Trusted MDX prose plus optional unique SEO title/description. Render the reusable inquiry outside the MDX body. Exclude personal guest data and unsupported testimonials. |

Author from owner evidence, review facts and photo rights, compile Velite, inspect the generated record, check preview and obtain approval before production. Changing a public slug requires an approved redirect. A published production offering must be verified, have appropriate images and at least one supported inquiry option and resolve an approved contact. If contacts may vary per unit, resolve a reviewed config ID. Never accept the recipient from form input.

Prototype fixtures need an explicit demo label on listing and detail. Separate them during generation or filter them before every production consumer, including direct lookup, related listings, params, metadata, structured data and sitemap. A direct request for an excluded slug must return 404. Validate required records and expected counts even if a generator emits warnings. Keep drafts and private assets outside public asset output when confidentiality matters.
