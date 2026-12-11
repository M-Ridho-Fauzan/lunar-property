# Static-first V1 foundation handoff

Lunar is the PMS development repository. Start with the [PMS handoff](PMS-HANDOFF.md) for the current phase and roadmap. This page records the V1 foundation and its release evidence.

| Status | Evidence and next action |
|---|---|
| Local prototype | The reference supports landing, catalog, unit detail, editorial examples, theme switching and browser-only inquiry previews. Prototype builds default to noindex, with an empty sitemap. See the [Phase 07 QA report](QA_REPORT.md). |
| Template reuse | Start from a reviewed source copy. Keep the static publishing, theme and test infrastructure and replace the Lunar identity, business model and assets as required. See the [template guide](TEMPLATE_GUIDE.md) and [architecture](ARCHITECTURE.md). |
| Public production | Owner verification, redistribution rights, official host checks and release approval remain open. Track those only if a release is requested. See [Readiness](READINESS-CHECKLIST.md) and [Owner decisions](OPEN-QUESTIONS.md). |

Use [README](../README.md) for setup, [AGENTS](../AGENTS.md) for repository conventions, [Content](CONTENT.md) for schema and publishing changes and [Testing](TESTING.md) for the local gates. Use `pnpm run dev` to author content, `pnpm run build` and `pnpm start` to inspect a production artifact locally, and the Playwright suite to verify behavior against loopback.

Use Lunar's V1 baseline as the foundation for PMS development in the same repository. When preparing a separate repository from the template, exclude private sources and historical Git metadata. The [distribution review](SECURITY.md#template-distribution-review) records what was found. The [foundation report](FOUNDATION-REPORT.md) preserves earlier audit history.
