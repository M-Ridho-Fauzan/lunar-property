# Lunar Property

## Approved PMS direction

Lunar Property is the final development target for a full-stack Property Management System. The intended stack is Next.js, TypeScript, Supabase and PostgreSQL. The [PMS handoff](docs/PMS-HANDOFF.md) records the roadmap, reference boundaries and decisions that still need approval.

## Static-first V1 baseline

The sections below record the V1 scope and remain applicable to the current implementation until the relevant migration phases are completed.

### Owner scope

A visitor discovers apartments on a landing-oriented site and can inquire about a specific offering. Search discoverability and a CTA per apartment are owner priorities. The site has no application backend.

### Accepted technical direction

Use Next.js App Router, TypeScript, Velite and trusted MDX. The current deliverable is a local prototype and reusable static-first reference. A hosted preview or public release requires a separate decision and its own gates. Each offering has a client-side inquiry form. On an approved live site, the visitor reviews the details, opens WhatsApp with a prefilled message and presses Send personally. The operator confirms availability, terms and payment outside the website.

### Product and design evidence

The PDFs illustrate “Live · Invest · Belong”, a premium and welcoming identity, furnished apartments and short or extended stays. Families and business travelers appear in the sample copy. Locations, audience priorities, advertising claims and rental terms await owner verification. See [requirements and source precedence](docs/REQUIREMENTS.md).

The implemented reference includes a landing page, apartment catalog, unit detail, theme switching and local inquiry previews. The About and Contact routes contain prototype editorial examples. Approved company copy, FAQ and policies remain owner work for a potential public release.

### Success criteria

A visitor can identify a unit, understand its supported rental option and reach its inquiry by keyboard or touch. A crawler can find the same verified information in production HTML. A prototype visitor sees the demo status before interacting. An outbound click, if measurement is later approved, measures inquiry intent. Guest accounts, investment services, inventory, payments and reservation confirmation fall outside scope.

### Product Scope

Lunar Property is a static property catalog and booking inquiry website built with Next.js and Velite.

#### In Scope

- Building-based property discovery.
- Building information, facilities, and galleries.
- Apartment type information, amenities, capacity, and galleries.
- Static property content management using Velite.
- Manual listing status management.
- Booking inquiry form.
- WhatsApp-based booking communication.
- Owner-managed availability, pricing, and payment confirmation.

The reference stores building information on the apartment record. The broader building and apartment discovery scope describes future product needs. The handoff uses the existing apartment collection and route structure.

#### Out of Scope

- Real-time unit availability.
- Physical unit inventory management.
- Automated reservation confirmation.
- Dynamic pricing engine.
- Automated payment processing and verification.
- Transactional database.
- Customer accounts.
- Administration dashboard.
- Automated refunds and cancellation management.

#### Booking Responsibility

Submitting an inquiry does not constitute a confirmed reservation.

Final availability, pricing, unit assignment, payment, and booking confirmation are handled directly by Lunar Property through WhatsApp.

#### Scope Changes

Features requiring transactional infrastructure, automated payments, real-time inventory, or additional backend services must be evaluated separately and require approval of additional development scope, budget, and ongoing maintenance responsibilities.
