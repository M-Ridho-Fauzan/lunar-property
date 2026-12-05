# Foundation security review

The content timestamp now comes from frontmatter. See the [remediation audit](FOUNDATION-REPORT.md#roadmap-step-1-remediation) for dependency fixes and residual findings. Restrict executable content to reviewed authors. The current MDX renderer uses new Function, and Markdown posts render generated HTML. Never connect unauthenticated submissions, uploads or scraped text to either path.

| Boundary | Proposed control and verification |
|---|---|
| Build dependencies and external skills | Keep pnpm's lockfile. Review direct/transitive advisories and scripts before installation. Review a skill's launcher, update mechanism, filesystem and network rights before executing it. Prefer read-only documentation over duplicate agents or broad shell grants. |
| Guest browser to WhatsApp | Resolve the recipient from owner-approved config. Validate option IDs, dates, duration and guest bounds locally. Encode once, preview locally and hand off only on deliberate user action. Never log names, requests or query strings, store form entries, or post them to site services. |
| Content to generated assets | Review data and image rights before build. A 404 or noindex cannot protect media already written to public/static. Exclude private files before generation. Keep both source PDFs outside public. |
| Hosting | Verify HTTPS, referrer policy, frame-ancestors and content-type protections against actual responses. Test a CSP against theme initialization, images and deployed Next resources before enforcing it. Use access controls for confidential previews. |
| Secrets and settings | Inspect config by allowlisted field name. Keep OAuth, tokens and private env values out of docs, commits, command output and public bundles. Root ignore rules cover local environment files, .codex, .aws and private agent files. Review any already-tracked settings in the authoritative checkout. |

Audit output is a dependency inventory signal. Applicability and fixed versions require advisory-by-advisory triage before a public deployment. Local secret-pattern inspection cannot cover history, high-entropy secrets or service-side settings. Use a maintained redacting scanner after approval. Security review for this foundation used source inspection and advisory lookup. Active penetration workflows are unnecessary for these controls.
