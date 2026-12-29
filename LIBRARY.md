# Skill library — Agenty Buddy

A curated, task-oriented library with **12 original installable skills** and **33 verified upstream recommendations** across 26 categories. The machine-readable source of truth is [library/catalog.json](library/catalog.json). Bundled skills are included in the release package under the library directory; upstream entries are links and installation guidance only, not redistributed instructions.

## Recommended workflow

1. Use the main Agenty Buddy skill to classify the request and capture the acceptance case.
2. Look for an already available skill/tool that matches the task and host. Recommend a small set of relevant optional skills with a concrete reason; avoid loading every skill or competing workflows at once.
3. If the user wants another skill, explain whether it is bundled or third-party. Confirm real host support and choose a scope. Inspect upstream source, license, prerequisites, scripts/hooks and any data or network behavior before installing or executing.
4. Combine complementary skills (for example design + browser QA) and retain a single acceptance contract. Resolve contradictory guidance using project requirements, host constraints and the user's chosen workflow. A skill does not add tool permissions, activate a model or authorize deployment.

## Ready-to-use status

- **Prompt-ready (12 bundled):** use the skill text immediately via `library prompt <id>`, attach or paste it in a compatible chat. Native skill installation is optional for this use.
- **Already available in your agent:** check the host's own skill inventory first. If it exposes the desired skill, invoke it without reinstalling it. A folder found by the local CLI is evidence of presence, not proof of activation or matching upstream revision.
- **Check host (33 upstream):** external links remain suggestions. If not already available, inspect the pinned source and prerequisites and optionally install the selected skill. Do not reinstall or duplicate an existing skill.

`library status --agent codex --scope both` identifies the catalog's known names at the selected agent's standard local project/user paths. `--ready` limits status to prompt-ready entries and manifests present on disk; linked/unreadable manifests are reported as unknown. Custom agent paths, cloud sessions and in-memory tools are not detected. Confirm readiness in the actual host.

## CLI (offline selection and local installation)

After installing the Agenty Buddy npm-compatible package, run:

```sh
agenty-buddy library list
agenty-buddy library list --ready
agenty-buddy library status --agent claude --scope project --ready
agenty-buddy library list --category mobile
agenty-buddy library recommend --category web --query "responsive layout animation"
agenty-buddy library recommend --query "android compose performans" --kind upstream
agenty-buddy library show agenty-motion-accessibility
agenty-buddy library install agenty-motion-accessibility --agent claude --scope project --dry-run
agenty-buddy library install agenty-motion-accessibility --agent claude --scope project
agenty-buddy library prompt agenty-motion-accessibility
```

Use `library help` for categories and options. The recommender is transparent keyword/category matching, including selected Turkish terms, not a model call or a complete discovery service. It does not claim a recommendation is installed, compatible or tested on your machine. For a chat-only host, `library prompt` prints a **bundled** skill for attaching or pasting; the main standalone prompt contains the catalog and can suggest relevant companion IDs.

The main skill installer copies the catalog and library guide, not the companion skills themselves. Install companions individually as needed. Each bundled skill has a valid `SKILL.md` and MIT license. Existing installation folders are never overwritten. A recursively scanning host may discover nested companions if you clone the full repo into a native skills folder; use the explicit CLI installer if you want only the main skill.

## Third-party skills

External entries refer to primary upstream sources and exact commit identifiers checked on 2026-12-29. The source URL points at the verified skill file; the JSON also includes a separate license URL and cautions. Licenses describe upstream terms at that revision; inspect the specific file and repository before use. Agenty Buddy does not vend, redistribute, certify or execute external content.

`agenty-buddy library show <upstream-id>` gives a source link and a suggested interactive command using the independently maintained [Vercel Skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md). Review the installer and selected skill first. Pinning a source commit identifies the reviewed source; the installer, host and dependencies have their own requirements. The command is only an optional convenience; choose your actual supported host and scope, and never use an automatic all-skills install just to satisfy a recommendation. For manual setup, inspect the commit and copy the selected skill directory with its applicable supporting resources using your host's documented skill mechanism.

## Catalog

| Skill ID | Readiness | Distribution / license | Main categories | Use for | Primary source |
| --- | --- | --- | --- | --- | --- |
| `agenty-motion-accessibility` | Prompt-ready | Bundled (MIT) | web, application, design | Design and verify accessible motion for controls, galleries, menus and same-page transitions. Use when an interaction jumps, replays unexpectedly, ignores reduced motion or loses focus. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-motion-accessibility) |
| `agenty-responsive-browser-qa` | Prompt-ready | Bundled (MIT) | web, application, testing | Diagnose responsive layout, navigation and content regressions in rendered websites or browser products, including long labels, zoom and narrow viewport failures. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-responsive-browser-qa) |
| `agenty-mobile-lifecycle` | Prompt-ready | Bundled (MIT) | application, mobile, testing | Verify mobile application state, lifecycle recovery and perceived performance across backgrounding, interruption, restart and constrained devices. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-mobile-lifecycle) |
| `agenty-debugging-evidence` | Prompt-ready | Bundled (MIT) | web, application, testing | Turn a reported software defect into a reproducible case, discriminating diagnosis and narrowly verified repair. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-debugging-evidence) |
| `agenty-release-readiness` | Prompt-ready | Bundled (MIT) | application, web, deployment | Prepare and verify an authorized software release, artifact identity, contents, environment separation and realistic recovery. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-release-readiness) |
| `agenty-privacy-review` | Prompt-ready | Bundled (MIT) | application, web, privacy | Review feature data handling and access boundaries using source inspection, synthetic records and authorized defensive checks. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-privacy-review) |
| `agenty-design-system` | Prompt-ready | Bundled (MIT) | web, application, design | Create or audit a coherent design system for UI changes, reusable tokens, semantic component states and brand-specific hierarchy. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-design-system) |
| `agenty-seo-validation` | Prompt-ready | Bundled (MIT) | web, seo, testing | Validate public web search readiness, canonical routing, sitemap, robots, favicon and social metadata using actual deployed responses. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-seo-validation) |
| `agenty-api-contract` | Prompt-ready | Bundled (MIT) | application, web, api | Design, test or review API and bot integrations with versioned contracts, authentication boundaries, retries and failure-handling fixtures. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-api-contract) |
| `agenty-database-migrations` | Prompt-ready | Bundled (MIT) | application, backend, data | Plan and test schema changes, data migration, indexes, backups and rollback with populated fixtures and explicit recovery boundaries. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-database-migrations) |
| `agenty-localization-content` | Prompt-ready | Bundled (MIT) | web, application, documentation | Review translations, text overflow, semantic content, factual claims and locale-specific navigation across web or application interfaces. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-localization-content) |
| `agenty-review-gate` | Prompt-ready | Bundled (MIT) | application, web, testing | Perform evidence-based independent review of a candidate commit or artifact against user requirements, regressions, risk and product usability. | [Source](https://github.com/tsdevfrostyts/agenty-buddy/tree/main/library/bundled/agenty-review-gate) |
| `cloudflare-web-perf` | Check host | Upstream · Apache-2.0 | web, performance, testing | Diagnose slow page loads, layout shifts and sluggish interaction. | [Source](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/web-perf/SKILL.md) |
| `cloudflare-workers-best-practices` | Check host | Upstream · Apache-2.0 | web, backend, deployment | Review existing Worker request handling and configuration. | [Source](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/workers-best-practices/SKILL.md) |
| `cloudflare-wrangler` | Check host | Upstream · Apache-2.0 | web, deployment, release | Preview or deploy an existing Wrangler-configured project. | [Source](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/wrangler/SKILL.md) |
| `cloudflare-durable-objects` | Check host | Upstream · Apache-2.0 | application, backend, database | Coordinate persistent room/session state. | [Source](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/durable-objects/SKILL.md) |
| `cloudflare-agents-sdk` | Check host | Upstream · Apache-2.0 | application, backend, api | Build stateful Cloudflare Agents SDK apps. | [Source](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/agents-sdk/SKILL.md) |
| `cloudflare-platform` | Check host | Upstream · Apache-2.0 | web, architecture, deployment | Select appropriate Cloudflare services for an existing project. | [Source](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/cloudflare/SKILL.md) |
| `cloudflare-one` | Check host | Upstream · Apache-2.0 | web, security, privacy | Review or configure access policies for a private preview. | [Source](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/cloudflare-one/SKILL.md) |
| `cloudflare-email-service` | Check host | Upstream · Apache-2.0 | application, backend, integration | Implement authorized email routing or delivery integrations. | [Source](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/cloudflare-email-service/SKILL.md) |
| `anthropic-frontend-design` | Check host | Upstream · Apache-2.0 | web, design, accessibility | Develop distinctive interfaces suited to the subject rather than generic templates. | [Source](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design/SKILL.md) |
| `anthropic-webapp-testing` | Check host | Upstream · Apache-2.0 | web, application, testing | Reproduce local UI regressions in Playwright. | [Source](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/webapp-testing/SKILL.md) |
| `anthropic-web-artifacts-builder` | Check host | Upstream · Apache-2.0 | web, design, application | Prototype multi-view interactive HTML artifacts. | [Source](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/web-artifacts-builder/SKILL.md) |
| `anthropic-brand-guidelines` | Check host | Upstream · Apache-2.0 | design, documentation | Use Anthropic's own brand colors/type only when requested. | [Source](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/brand-guidelines/SKILL.md) |
| `marketing-seo-audit` | Check host | Upstream · MIT | web, seo, research | Investigate indexing, canonical URLs and search visibility. | [Source](https://github.com/coreyhaines31/marketingskills/blob/52e78c716af775e50b80f72025413872aa0b09b5/skills/seo-audit/SKILL.md) |
| `vercel-react-best-practices` | Check host | Upstream · MIT (upstream declaration) | web, application, performance | Review React/Next.js rendering and data-fetching bottlenecks. | [Source](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices/SKILL.md) |
| `vercel-composition-patterns` | Check host | Upstream · MIT (upstream declaration) | web, application, architecture | Improve composable React components and reduce prop complexity. | [Source](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/composition-patterns/SKILL.md) |
| `impeccable` | Check host | Upstream · Apache-2.0 | web, design, motion | Polish hierarchy, interaction feedback, transitions and visual design. | [Source](https://github.com/pbakaus/impeccable/blob/5b8a57f563a217cdae9328ffe7adaae972be7b5c/.agents/skills/impeccable/SKILL.md) |
| `vercel-web-design-guidelines` | Check host | Upstream · MIT (upstream declaration) | web, design, accessibility | Review interface accessibility, keyboard behavior and UI consistency. | [Source](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines/SKILL.md) |
| `android-testing-setup` | Check host | Upstream · Apache-2.0 | application, mobile, testing | Set up Android unit and UI test harnesses. | [Source](https://github.com/android/skills/blob/c3391a1fd07434c7d4e4b34838cbca26e5f569d0/testing/testing-setup/SKILL.md) |
| `android-adaptive` | Check host | Upstream · Apache-2.0 | application, mobile, design | Design for tablet, foldable and phone configurations. | [Source](https://github.com/android/skills/blob/c3391a1fd07434c7d4e4b34838cbca26e5f569d0/jetpack-compose/adaptive/SKILL.md) |
| `android-compose-performance` | Check host | Upstream · Apache-2.0 | application, mobile, performance | Profile recomposition and scrolling jank. | [Source](https://github.com/android/skills/blob/c3391a1fd07434c7d4e4b34838cbca26e5f569d0/jetpack-compose/jetpack-compose-performance/SKILL.md) |
| `android-anr-audit` | Check host | Upstream · Apache-2.0 | application, mobile, performance | Diagnose application-not-responding traces. | [Source](https://github.com/android/skills/blob/c3391a1fd07434c7d4e4b34838cbca26e5f569d0/performance/anr-audit-and-fix/SKILL.md) |
| `android-permissions` | Check host | Upstream · Apache-2.0 | application, mobile, security | Review application manifest and exported component permissions. | [Source](https://github.com/android/skills/blob/c3391a1fd07434c7d4e4b34838cbca26e5f569d0/security/android-permissions-security/SKILL.md) |
| `supabase-postgres` | Check host | Upstream · MIT | application, backend, database | Review SQL schemas, indexes and query planning. | [Source](https://github.com/supabase/agent-skills/blob/c9be0e931b7930f7d02126d04774d904c381e7d7/skills/supabase-postgres-best-practices/SKILL.md) |
| `supabase-platform` | Check host | Upstream · MIT | application, backend, api | Work with Auth, Storage, Realtime or Edge Functions. | [Source](https://github.com/supabase/agent-skills/blob/c9be0e931b7930f7d02126d04774d904c381e7d7/skills/supabase/SKILL.md) |
| `superpowers-systematic-debugging` | Check host | Upstream · MIT | application, web, debugging | Reproduce and establish cause before changing code. | [Source](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md) |
| `superpowers-tdd` | Check host | Upstream · MIT | application, web, testing | Create a failing regression/feature test before a repair. | [Source](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md) |
| `superpowers-code-review` | Check host | Upstream · MIT | application, web, review | Review implementation versus requirements before merge. | [Source](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review/SKILL.md) |
| `superpowers-git-worktrees` | Check host | Upstream · MIT | application, web, git | Isolate concurrent work without switching a user's current branch. | [Source](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-git-worktrees/SKILL.md) |
| `superpowers-verification` | Check host | Upstream · MIT | application, web, testing | Substantiate completion with fresh relevant checks. | [Source](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md) |
| `anthropic-mcp-builder` | Check host | Upstream · Apache-2.0 | application, api, integration | Design authorized service integrations through MCP tools. | [Source](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/mcp-builder/SKILL.md) |
| `anthropic-skill-creator` | Check host | Upstream · Apache-2.0 | skills, documentation, research | Design and evaluate a reusable agent skill. | [Source](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/skill-creator/SKILL.md) |
| `copilot-api-breaking-changes` | Check host | Upstream · MIT | application, api, review | Review C# Web API and DTO changes against JS/TS consumers. | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/api-breaking-change-detector/SKILL.md) |
| `copilot-architecture-blueprint` | Check host | Upstream · MIT | application, web, architecture | Map the existing architecture into useful maintainable documentation. | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/architecture-blueprint-generator/SKILL.md) |

## Scope and attribution

All bundled entries are original Agenty Buddy content distributed under this project's MIT license. Third-party entries are independent upstream projects and are not endorsed or maintained by Agenty Buddy. Some require a provider, SDK, browser, test environment, or specialized tooling. Verify actual capabilities and approval boundaries. The catalog can become stale; verify source and prerequisites again before installing.
