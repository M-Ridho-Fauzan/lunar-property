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

## Private requirement PDFs

On 7 December 2026, an unauthenticated GitHub repository metadata request returned HTTP 200 and public visibility. Git tracks both files under `docs/preferences/` from the initial commit `00b29e2`. The current ignore rule matches the paths. The web build keeps them outside public assets, but anyone with repository access can read tracked files and earlier commits.

1. The maintainer should review distribution rights and audience with the owner now. If public distribution is unauthorized, prioritize an approved switch to private and review collaborators, forks, artifacts, existing downloads and shares. Visibility changes cannot recall existing copies.
2. After approval, retain the originals in access-controlled storage and untrack the PDFs from the current tree while keeping the local files and ignore rule. The PDFs would disappear from the latest working tree. A full clone would still include their historical blobs.
3. If the owner requires removal from reachable history, plan that separately with the maintainer. Preserve an access-controlled backup, coordinate a push freeze and collaborator re-clones, address forks/cached references with their owners or GitHub Support where applicable, and verify every branch and tag. Rotate any actual exposed credentials if later identified. Use redacted secret scanning on the current tree and history before sharing.
4. Recheck anonymous access and the final tracked tree after the approved remediation. This review made no access, index or history changes.

## Template distribution review

The Phase 07 handoff checked the current file inventory and all 11 commits reachable from local refs. The same two owner PDFs remain tracked and occur in the initial commit. The separate 12-byte editorial attachment is test data under the demo post. Copy source into a fresh directory without Git metadata and exclude `docs/preferences/`. Keep the originals in the existing workspace pending an owner decision.

A redacted pattern check of 97 worktree text files and text in those commits found only the deliberate credential-shaped URL in the invalid-origin test. This check covers selected token and key formats. A maintained scanner, binary and high-entropy checks, service-side settings, other clones and remote visibility remain outside the result. No environment or credential paths were found in the tracked and historical path review. The root has no standalone project license. Source redistribution and asset rights need separate review before third-party sharing.

Treat `docs/BRAND_CONTENT.md`, `assets-local/`, `catatan.md`, local agent history and browser artifacts as excluded by default. Replace or obtain rights for the Lunar wordmark, icon, hero imagery and any retained media. The font notices and individually documented demo credits travel with their applicable assets. Follow the reviewed copy procedure in the [template guide](TEMPLATE_GUIDE.md#prepare-a-clean-source-copy).

[GitHub guidance on removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
