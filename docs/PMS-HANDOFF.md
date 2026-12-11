# Lunar Property PMS handoff

Phase 00 is complete. Phase 01 is in progress. Phase 01B prepares the local recovery point, integration branch and documentation for review.

## Current implementation

[Lunar Property](https://github.com/M-Ridho-Fauzan/lunar-property) is the final development repository and remains public. Its current implementation is the static-first V1 apartment site with local content, search discovery and inquiry previews. V1 remains in place until the relevant migration phases are complete. Keep its [foundation handoff](START-HERE.md), [product scope](../PRODUCT.md) and [test evidence](QA_REPORT.md) available throughout the transition.

The V1 recovery commit is `e06fd2c7f2e2ec78838f572d1f8a6781d6f2fcdc`. The local annotated tag `v1.0-static` and the starting point of `develop/pms` use that commit. Keep `main` as the stable V1 baseline during integration.

## Approved direction and pending decisions

Build a full-stack Property Management System with Next.js, TypeScript, Supabase and PostgreSQL. Preserve the Lunar frontend, design system, SEO, accessibility and testing foundations where they fit the approved PMS requirements.

Supabase is the intended operational data source. The final schema and migration strategy still require approval. Obtain approval for architecture decisions, destructive operations, commits, pushes and deployments. Use the [repository instructions](../AGENTS.md) for day-to-day work.

## Arka reference

Use [Arka Property](https://github.com/M-Ridho-Fauzan/arka-property) for functional and backend reference. Its Phase 01 baseline is `aa7bc1ddd0e8bbebfaa4acdbf7fad29618394bbb`. Keep Arka and its live Supabase database read-only. Phase 01 permits no live database access.

Arka documentation, AI-generated instructions, seed data, admin workflows and SEO implementation may be stale, ambiguous or incorrect. In the relevant approved phases, verify candidate capabilities against actual source code, database schema, runtime behavior and confirmed business requirements. Record discrepancies and confirm desired behavior before adopting a capability or reusing code.

## Public repository review

Before any push, review unresolved distribution concerns in the proposed changes and in any refs to be published, including the V1 recovery tag. The V1 baseline already tracks documents under `docs/preferences/` and `docs/BRAND_CONTENT.md`. Review publication rights and handling with the owner. Keep credentials, private Arka source and documents, and sensitive business information out of Lunar changes. See the [V1 distribution review](SECURITY.md#template-distribution-review).

## Approved roadmap

### Stage I — Discovery & Technical Assessment

- Phase 00 — Project Discovery & Context Handoff (completed)
- Phase 01 — Workspace & Repository Integration (in progress)
- Phase 02 — Skills, Plugins & MCP Assessment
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
