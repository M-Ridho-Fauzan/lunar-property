# Lunar development tooling

## Windows environment

Phase 02C verified Git 2.48.1.windows.1 and Node.js 22.14.0 in Codex. A targeted
host PowerShell check returned Node.js 22.14.0, npm 11.13.0, pnpm 10.14.0,
Codex CLI 0.174.0, and Playwright CLI 0.1.25. VS Code 1.150.0 has the Codex
extension 26.1201.41126, whose bundled native CLI reports 0.174.0-alpha.17.

In the managed Codex Windows sandbox, npm, pnpm, and the global Codex and
Playwright CLI npm shims failed with `EPERM` while Node resolved the user profile
path. The same shims worked with the ordinary Windows account. The bundled
native `codex.exe` also worked inside the sandbox. Use ordinary PowerShell for
pnpm if the sandbox reproduces this error, or use targeted approval for the
specific Codex command. The version checks require no changes to Windows
permissions, PATH, or tool installations.

```powershell
node --version
& "$env:APPDATA/npm/pnpm.cmd" --version
& "$env:APPDATA/npm/playwright-cli.cmd" --version
```

Host Supabase CLI 2.109.1 was confirmed by the owner. In Phase 02A the sandbox
blocked its native executable when it attempted to write telemetry to the user
profile. Docker Client 27.5.1 was present and its daemon was unreachable.
Docker is optional for current Lunar development.

## Formatting and validation

Git, EditorConfig, and Prettier specify LF for text. EditorConfig uses UTF-8,
two spaces, and a final newline. It preserves trailing spaces in Markdown and
MDX where they can represent hard breaks. Git keeps binary assets out of text
conversion and treats the historical plain-text demo with a `.pdf` suffix as
text. The existing checkout contains mixed and CRLF line endings. Apply
formatting to files being edited and review the resulting diff.

Prettier 3.8.4 is an exact local devDependency. The stable release declares
Node.js 14 or newer, which covers the verified Node.js 22 installation. The
formatting profile follows the common Lunar source style with single quotes
in JavaScript and TypeScript, no semicolons, and no trailing commas. It wraps
at a target width of 100. Workspace settings select the Prettier extension
for format-on-save, keep ESLint diagnostics enabled, and disable ESLint
formatting and fix-all on save. The existing workspace colors are retained.
Use ESLint for code quality and TypeScript for type checking.
Interactive VS Code format-on-save is **NOT VERIFIED**. Phase 02D verifies
the workspace settings and formatter behavior from the command line.

```powershell
pnpm run format:check lib/utils.ts components/ui/native-select.tsx
pnpm run format lib/utils.ts
pnpm run lint
pnpm run typecheck
```

The format scripts take explicit paths. Generated output, caches, lockfiles,
snapshots, and local agent and environment files are excluded. Existing style
drift can make a check exit 1. The Phase 02C baseline sample reported this
for `next.config.ts`, `eslint.config.mjs`, and `playwright.config.ts`.
Run type checking after generating the Velite and Next.js declarations as
described in [testing](TESTING.md).

For browser work, use Playwright CLI for interactive exploration and the
project's Playwright Test 1.65.2 for regression coverage. The project can use
the installed Chrome channel when the bundled browser revisions are absent.
Set `$env:PLAYWRIGHT_CHROMIUM_CHANNEL = 'chrome'` in the PowerShell session
before running `pnpm run test:e2e` when a full test run is scheduled. The
regression suite builds and starts Lunar using the existing loopback
configuration.

Phase 02C discovered 25 tests with `playwright test --list`. The isolated
smoke test loaded the Chrome channel from `playwright.config.ts` and checked
a heading in an offline HTML page using system Chrome 158.0.8127.108. Chrome
startup timed out in the Codex sandbox and passed through the narrowly
approved host runner. Run browser tests from ordinary PowerShell if the
sandbox timeout recurs. The smoke test used no application server or
downloaded browser.

## Primary skills

| Work                 | Primary workflow                                                                                                                  |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| React and Next.js    | `vercel-react-best-practices`. Use `vercel-composition-patterns` for component composition decisions.                             |
| UI and design        | `impeccable` for design work and `lunar-design-review` for reviewing the rendered Lunar UI.                                       |
| Browser exploration  | `playwright-cli` with a scoped local session.                                                                                     |
| Automated regression | Project Playwright Test using the existing suite.                                                                                 |
| Accessibility        | axe-core in Playwright Test and the applicable accessibility skill for keyboard, focus, and other manual checks.                  |
| Database             | `supabase` for platform workflows and `supabase-postgres-best-practices` for PostgreSQL schema, query, and performance decisions. |
| Security             | `security-best-practices` for code review and `security-threat-model` when threat modeling is requested.                          |
| SEO                  | `lunar-seo-review` for Lunar indexing policy and `seo-audit` for diagnosis.                                                       |
| Final QA             | `lunar-release-check` for release gates and `web-quality-audit` for cross-domain QA.                                              |

Choose supporting skills for specific questions and reuse overlapping audit
evidence. Keep the Lunar static-first skills, including
`lunar-apartment-content`, through their respective migration phases.
Supabase skill files were detected in the plugin cache. Their installation
history and full runtime availability have not been independently verified.

## Working model

- The user is the developer, supervisor, and decision maker. The user sets
  priorities, reviews outcomes, and approves repository and product decisions.
- Codex is the local builder. It inspects Lunar, implements approved work,
  runs validation, and performs authorized Git operations.
- ChatGPT Web is the technical advisor, remote code reviewer, and independent
  assessor. It reviews pushed changes through GitHub.
- ChatGPT Work is optional for substantial tasks that draw on multiple sources.

Record decisions in the maintained project documentation. Use Arka as a
read-only reference and confirm requirements with the user.

### Git workflow

1. Develop on `develop/pms` and preserve `main` as the V1 baseline.
2. Review the diff and run relevant checks at meaningful task or phase
   checkpoints. Stage only the relevant files by explicit path and preserve
   unrelated user changes.
3. Obtain user approval before committing and pushing. Once approved, Codex
   may handle both operations. Push the integration branch with
   `git push origin develop/pms`.
4. Report the commit SHA, validation results, and remote synchronization.
   ChatGPT Web reviews the pushed commit through GitHub.
5. When sandbox restrictions block an approved Git operation, use narrowly
   scoped host execution if available. Otherwise, run the exact pending
   command in ordinary host PowerShell from the Lunar repository.

## Integrations

- Context7 returned public Next.js documentation results in Phase 02A and
  supported the Prettier and Playwright documentation lookup in Phase 02C. Use
  the existing plugin for version-sensitive references.
- Chrome DevTools is enabled locally and its tools are visible in the session.
  A Chrome DevTools MCP browser connection was not tested.
- Supabase is available as a session connector with recorded read and write
  grants. Keep the integration unchanged and evaluate project scoping and
  least privilege before database work. Phase 02 did not access live Supabase.
- The Phase 02A standalone `codex mcp list` checks reported zero directly
  configured servers. Session plugin tools were available independently.

## Deferred tooling

Evaluate Gitleaks and any additional security tooling in Phase 04. Evaluate
Docker and local Supabase runtime setup when needed for the approved
architecture and database phases (06–08). Revisit deployment and monitoring
tooling in Phase 18. The approved roadmap is in [the PMS handoff](PMS-HANDOFF.md).

References for formatting are the [Prettier release](https://github.com/prettier/prettier/releases/tag/3.8.4),
[Prettier installation guide](https://prettier.io/docs/install), and
[Git attributes reference](https://git-scm.com/docs/gitattributes).
