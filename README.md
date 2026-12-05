# Lunar Property

A static-first apartment showcase in preparation. This workspace currently contains a Next.js and Velite publishing starter. Its routes serve sample posts and pages. The Lunar catalog and inquiry flow are planned.

Start with the [foundation report](docs/FOUNDATION-REPORT.md) for the December 5, 2026 baseline, the [readiness checklist](docs/READINESS-CHECKLIST.md) for release gates, and [PRODUCT.md](PRODUCT.md) for owner scope.

## Local commands

Use pnpm and the existing lockfile. In a fresh authorized checkout, install with `pnpm install --frozen-lockfile`. This workspace already has dependencies.

| Command | Purpose |
|---|---|
| `pnpm run content` | Rebuild generated Velite collections and static assets |
| `pnpm run typecheck` | Check TypeScript without writing a build-info cache |
| `pnpm run dev` | Start the existing Next.js development server and content watcher |
| `pnpm run build` | Run the production build |
| `pnpm start` | Serve a successful production build locally |

Both Next.js build and dev await the initial Velite compilation. Posts use an explicit updated date when supplied and otherwise use the publication date. Run the content command before a standalone typecheck in a clean checkout. See [testing](docs/TESTING.md) and the [remediation results](docs/FOUNDATION-REPORT.md#roadmap-step-1-remediation).

Original source PDFs are in `docs/preferences/`. Keep them outside `public/`. See [START-HERE](docs/START-HERE.md) for the next implementation decision.
