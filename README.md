# Lunar Property

Lunar Property is the development target for a full-stack Property Management System (PMS). See the [PMS handoff](docs/PMS-HANDOFF.md) for the approved direction, roadmap and pending decisions.

The current implementation is the static-first V1 apartment showcase and inquiry prototype. The landing page, catalog, apartment detail and editorial examples render from local content. The default build labels demo content, prevents indexing and previews inquiries in the browser.

Use Node.js 22 and pnpm 10 with the existing lockfile. Run these commands from the repository root.

Lihat template guide di [`docs/TEMPLATE_GUIDE.md`](docs/TEMPLATE_GUIDE.md).

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

Next.js runs strict Velite compilation before the development server starts. On a fresh checkout, start Next once with `pnpm run dev` or run `pnpm run build` before `pnpm run typecheck`. This generates both the content types and Next's static-image declarations. See [Testing](docs/TESTING.md) for the production build, lint and browser gates.

| Start here                 | What to read                                                                                                                  |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Review the current handoff | [Project status and workflows](docs/START-HERE.md)                                                                            |
| Work on Lunar              | [Agent instructions](AGENTS.md), [product scope](PRODUCT.md), [design](DESIGN.md)                                             |
| Understand the code        | [Architecture and project structure](docs/ARCHITECTURE.md), [content publishing](docs/CONTENT.md)                             |
| Start another website      | [Template customization guide](docs/TEMPLATE_GUIDE.md)                                                                        |
| Review validation          | [Phase 07 QA](docs/QA_REPORT.md), [readiness checklist](docs/READINESS-CHECKLIST.md)                                          |
| Prepare a release          | [SEO](docs/SEO.md), [deployment](docs/DEPLOYMENT.md), [security](docs/SECURITY.md), [owner decisions](docs/OPEN-QUESTIONS.md) |
