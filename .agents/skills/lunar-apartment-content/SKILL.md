---
name: lunar-apartment-content
description: Prepare or review one Lunar apartment MDX offering from owner-supplied facts and check its eligibility for prototype or production.
---
Read docs/CONTENT.md and the corresponding owner questions. Inspect velite.config.ts first. If the apartment collection is absent, return a field mapping and missing evidence for the requested offering. Schema implementation is a separate change.

1. Match the stable slug, rental option IDs, units, rates, capacity and photo rights to the owner's record. Record unresolved items privately. Keep names and contact details of guests out of MDX.
2. For a prototype fixture, check its visible demo status and absence of an outgoing contact link. For a publishable unit, trace the same record through listing, detail, static params, metadata and sitemap.
3. Run the repository content and build commands. Check the emitted record and referenced assets. Verify the direct URL of an excluded record returns 404 in production mode, including when a visitor types the URL.

Report the command results, evidence for public fields and any unresolved publication blocker. Only trusted authors may provide MDX. A generated page alone cannot verify a rate, address or image licence.

Follow the [project image sourcing and generation policy](../../../AGENTS.md#image-sourcing-and-generation) when preparing or reviewing visual assets. Verify fixture labels and real-unit photo provenance.
