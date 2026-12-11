# Lunar Property PMS handoff

Phases 00, 01, and 02 are complete. Workspace verification confirmed the Lunar and Arka checkouts, the Lunar integration branch on GitHub, and the published V1 recovery tag. Phase 02 established the project formatting configuration and verified it on a limited sample. The [development tooling guide](DEVELOPMENT-TOOLING.md) records the approved working model, Git workflow, and validation commands.

## Tooling limitations and deferred work

- Use host PowerShell or narrowly scoped approval when Windows sandbox restrictions block npm, pnpm, Codex, or Playwright CLI shims.
- System Chrome passed the isolated Playwright smoke test on the host. Startup timed out in the managed sandbox. Interactive VS Code format-on-save remains unverified.
- Evaluate Gitleaks and any additional security tools in Phase 04. Evaluate Docker and the local Supabase runtime in the relevant database phases.
- Review the Supabase project scope and permissions before database work. Phase 02 did not access live Supabase.

## Current implementation

[Lunar Property](https://github.com/M-Ridho-Fauzan/lunar-property) is the final development repository. Its current implementation is the static-first V1 apartment site with local content, search discovery and inquiry previews. V1 remains in place until the relevant migration phases are complete. Keep its [foundation handoff](START-HERE.md), [product scope](../PRODUCT.md) and [test evidence](QA_REPORT.md) available throughout the transition.

The V1 recovery commit is `e06fd2c7f2e2ec78838f572d1f8a6781d6f2fcdc`. The annotated tag `v1.0-static` points to that commit locally and on GitHub. Keep `main` at the stable V1 baseline and use `develop/pms` for PMS integration.

## Approved direction and pending decisions

Build a full-stack Property Management System with Next.js, TypeScript, Supabase and PostgreSQL. Preserve the Lunar frontend, design system, SEO, accessibility and testing foundations where they fit the approved PMS requirements.

Supabase is the intended operational data source. The final schema and migration strategy still require approval. Obtain approval for architecture decisions, destructive operations, commits, pushes and deployments. Use the [repository instructions](../AGENTS.md) for day-to-day work.

## Arka reference

Use [Arka Property](https://github.com/M-Ridho-Fauzan/arka-property) for functional and backend reference. Its Phase 01 baseline is `aa7bc1ddd0e8bbebfaa4acdbf7fad29618394bbb`. Keep Arka and its live Supabase database read-only. Phase 01 permits no live database access.

Arka documentation, AI-generated instructions, seed data, admin workflows and SEO implementation may be stale, ambiguous or incorrect. In the relevant approved phases, verify candidate capabilities against actual source code, database schema, runtime behavior and confirmed business requirements. Record discrepancies and confirm desired behavior before adopting a capability or reusing code.

## Repository handling

Lunar is temporarily public. The owner will handle the change to private visibility. Retain `docs/BRAND_CONTENT.md`. Commit `c4e54d5` records the approved removal of the two owner PDFs from the integration branch. Keep credentials, private Arka source and documents, and sensitive business information out of Lunar changes.

## Approved roadmap

### Stage I — Discovery & Technical Assessment

- Phase 00 — Project Discovery & Context Handoff (completed)
- Phase 01 — Workspace & Repository Integration (completed)
- Phase 02 — Skills, Plugins & MCP Assessment (completed)
- Phase 03 — Comparative Codebase & Feature Audit
- Phase 04 — Security & Dependency Modernization

### Stage II — Product & System Architecture

- Phase 05 — Product Requirements & PMS Domain Modeling
- Phase 06 — Full-stack Architecture & Migration Strategy
- Phase 07 — Supabase Audit, Maintenance & Database Migration
- Phase 08 — Authentication, Authorization & Data Security

### Stage III — Application Foundation & Core Modules

- Phase 09 — Design System & Application Infrastructure
- Phase 10 — Property & Inventory Management
- Phase 11 — Rental Packages, Pricing & Availability
- Phase 12 — Reservation & Customer Management
- Phase 13 — Payment & Business Integrations
- Phase 14 — Operational Management & Maintenance

### Stage IV — User-facing Experience

- Phase 15 — Management Dashboard & Reporting
- Phase 16 — Public-facing Website

### Stage V — Quality & Release

- Phase 17 — SEO, Performance, Security & Final QA
- Phase 18 — Deployment, Monitoring & Maintenance
