# Lunar Property

## Owner scope

A visitor discovers apartments on a landing-oriented site and can inquire about a specific offering. Search discoverability and a CTA per apartment are owner priorities. The site has no application backend.

## Accepted technical direction

Use Next.js App Router, TypeScript, Velite and trusted MDX. Build static-first pages and host a prototype on a temporary Vercel domain after its release gates pass. Each offering has a client-side inquiry form. On an approved live site, the visitor reviews the details, opens WhatsApp with a prefilled message and presses Send personally. The operator confirms availability, terms and payment outside the website.

## Product and design evidence

The PDFs illustrate “Live · Invest · Belong”, a premium and welcoming identity, furnished apartments and short or extended stays. Families and business travelers appear in the sample copy. Locations, audience priorities, advertising claims and rental terms await owner verification. See [requirements and source precedence](docs/REQUIREMENTS.md).

The proposed first slice is a landing page with linked offerings, one static detail template, theme switching and a unit-specific inquiry. The dedicated catalog, company information, FAQ and policies depend on the inventory and approved copy. A labeled demo can support private review. No prototype inquiry leaves the site.

## Success criteria

A visitor can identify a unit, understand its supported rental option and reach its inquiry by keyboard or touch. A crawler can find the same verified information in production HTML. A prototype visitor sees the demo status before interacting. An outbound click, if measurement is later approved, measures inquiry intent. Guest accounts, investment services, inventory, payments and reservation confirmation fall outside scope.
