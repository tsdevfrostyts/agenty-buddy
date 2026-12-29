# Agenty Buddy

<a href="https://buymeacoffee.com/tsdevfrostyts"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee — support DevFrosty" width="180"></a>

**A portable development workflow for personal AI assistants and Dot-style agents.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) [Türkçe](README.tr.md)

Agenty Buddy is an independent, cross-provider, open-source **Agent Skill** by DevFrosty. It routes a development request into Application, Web Design, or Mixed work, offers a model choice when supported, and guides implementation, testing, review, and delivery. It is not an official OpenAI product or a model-switching plugin.

## What's new in v1.1.0

| Feature | What you can do |
| --- | --- |
| Expanded catalog | Find 45 skills across 26 categories: 12 original MIT-licensed companions and 33 pinned upstream recommendations. |
| Ready-to-use skills | Use bundled skill prompts directly in chats without installing native folders. |
| Local readiness check | Inspect known project/user skill paths for existing manifests without changing any files. |
| Task-based recommendations | Search by category and keywords, including selected Turkish terms, and inspect why a skill is relevant. |
| Explicit installation | Preview and install one bundled companion at a time; existing skills are preserved. |
| Portable workflow | Use the full prompt or export application, web or mixed instructions for a text-only agent. |

See the [v1.1.0 release](https://github.com/tsdevfrostyts/agenty-buddy/releases/tag/v1.1.0) and [changelog](CHANGELOG.md) for the published package and version history.

## How the workflow works

1. **Understand the task:** choose Application, Web Design or Mixed, inspect the existing project and identify expected results.
2. **Choose capabilities:** offer a real model choice when supported and recommend only relevant skills; reuse those already available.
3. **Implement and review:** preserve the project's conventions, test realistic success and failure cases, and delegate a separate review only when the host supports it.
4. **Verify and deliver:** distinguish completed tests from unchecked assumptions, show evidence and known limitations, and respect the requested release or deployment scope.

| Example request | Suggested starting point |
| --- | --- |
| Improve an Android profile screen | Application + `agenty-mobile-lifecycle`; verify navigation, state and touch targets. |
| Make a website's gallery feel smoother | Web Design + `agenty-motion-accessibility` and browser QA; verify keyboard and reduced-motion behavior. |
| Diagnose a broken sign-in flow | Application + `agenty-debugging-evidence` and `agenty-api-contract`; reproduce the failure before changing code. |
| Prepare a website and its supporting API | Mixed + separate UI and API acceptance checks; use the release-readiness skill before an authorized deployment. |

## Categories

| Category | Applies to |
| --- | --- |
| Application | Android, iOS, desktop, web applications, PWA, CLI, APIs, bots, data, security, performance, packaging |
| Web Design | Websites, UI/UX, layout, typography, responsive design, branding, accessibility, motion, SEO, privacy, deployment |
| Mixed | Separately testable application and website deliverables |
| Other | Normal workflow for requests outside the skill's scope |

## Cross-agent support

Use Agenty Buddy with Claude Code, Grok Build (including the Agent SDK/bot), Gemini CLI, Copilot, Codex and other compatible agents. The core is vendor-neutral. For plain Grok chat, ChatGPT/Dot or a custom bot, attach or paste the [standalone prompt](PORTABLE-PROMPT.md). Native loading and model switches depend on the host; see the [compatibility and installation guide](COMPATIBILITY.md) for exact documented paths and the offline exporter.

## Skill library

12 original, installable companion skills plus 33 hand-picked, source-verified upstream recommendations across 26 categories. [Browse the library](LIBRARY.md) or filter the local catalog:

```sh
agenty-buddy library list
agenty-buddy library list --ready
agenty-buddy library status --agent codex --scope project --ready
agenty-buddy library recommend --category web --query "animation and accessibility"
agenty-buddy library show android-compose-performance
agenty-buddy library install agenty-responsive-browser-qa --agent codex
```

Use `--ready` for bundled prompt-ready skills (no native installation needed for text use); local `status` also shows existing manifests, subject to host activation. Bundled skills are copied only when you select them. Upstream entries reference pinned sources, license and optional reviewed setup; no third-party code is bundled or silently downloaded. The main skill recommends only relevant skills and checks host support. The portable prompt contains the catalog for plain chat.

### Choose a skill without installing everything

| Status | Meaning | Next step |
| --- | --- | --- |
| Prompt-ready | One of the 12 bundled skills can be read or pasted directly. | `agenty-buddy library prompt <id>` |
| Present on disk | A matching manifest exists in a known local path. | Confirm the host recognizes it, then invoke it; do not reinstall unnecessarily. |
| Check host / absent | The upstream recommendation is not confirmed locally. | Check your agent's own inventory and review the pinned source before any optional installation. |
| Unknown | The manifest or path could not be verified safely. | Inspect the host's configuration; do not assume it is missing or active. |

For example, print a ready-to-use motion prompt:

```sh
agenty-buddy library prompt agenty-motion-accessibility
```

Paste the output into your chat alongside your task, or explicitly install the companion if your host supports native skills. For a full catalog and individual sources, visit [LIBRARY.md](LIBRARY.md).

## The model picker

When a compatible host genuinely supports both models, Agenty Buddy suggests **GPT-6.2 Sol**, **GPT-6.2 Astra**, or **Auto** before substantial work. Sol is a suggested choice for focused tasks; Astra is suggested for complex work and reviews. A user's explicit choice takes precedence. The host may provide native selection, subagent delegation, or neither. The skill does not unlock models, create a subscription, bypass tool permissions, or guarantee a particular model or independent review.

## Install via npm or npx (v1.1.0)

Install from the published GitHub release tarball with Node.js 20 or newer. No npm account or registry publication is required for this route.

```sh
npx --yes --allow-remote=root --package=https://github.com/tsdevfrostyts/agenty-buddy/releases/download/v1.1.0/agenty-buddy-1.1.0.tgz -- agenty-buddy list
npx --yes --allow-remote=root --package=https://github.com/tsdevfrostyts/agenty-buddy/releases/download/v1.1.0/agenty-buddy-1.1.0.tgz -- agenty-buddy install --agent claude --scope project
```

npm 12 disables remote tarballs by default. The command-scoped `--allow-remote=root` opts into this explicitly chosen URL; omit it on older npm versions. Alternatively, download the TGZ, verify its SHA-256 against the release, and run `npx --yes --package=./agenty-buddy-1.1.0.tgz -- agenty-buddy list`. No permanent npm setting change is required. See [npm configuration](https://docs.npmjs.com/cli/v12/commands/npm-install/#allow-remote).

For repeated use:

```sh
npm install --global --allow-remote=root https://github.com/tsdevfrostyts/agenty-buddy/releases/download/v1.1.0/agenty-buddy-1.1.0.tgz
agenty-buddy install --agent codex --scope user
agenty-buddy prompt
```

Use `--dry-run` to preview the target, and see [all agent choices](COMPATIBILITY.md). The CLI copies only packaged skill files and refuses an existing destination; it does not change model settings, execute a model, or install into any agent automatically. Package-name-only commands such as `npx agenty-buddy` require a separate npm registry publication; use the verified release URL until that exists.

[Download release ZIP or npm tarball](https://github.com/tsdevfrostyts/agenty-buddy/releases/tag/v1.1.0)

## Getting started

1. Clone the repository or download its source.
2. Use the explicit CLI installer or copy the main-skill files listed in [COMPATIBILITY.md](COMPATIBILITY.md) into the host's supported directory. Include `LIBRARY.md` and `library/catalog.json`, but select companion skills individually rather than automatically copying the bundled directories. For a text-only host, attach or paste [PORTABLE-PROMPT.md](PORTABLE-PROMPT.md).
3. Invoke the skill according to that host, for example: `Use $agenty-buddy to improve my Android app's profile screen.`
4. Choose an actually available model if asked, then provide your target project and goal.

No API key, extra dependency, or network connection is required to **read** the Markdown skill. The optional Node CLI installs it from a release package. Actual task execution depends on the selected host and its permissions. Dot compatibility depends on the agent host supporting user-provided skills; this repository is not automatically installed in anyone's assistant.

## Updating an existing installation

The CLI package and the native skill folder are separate. Updating the CLI from v1.0.0 to v1.1.0 does **not** replace an existing native copy; the installer deliberately refuses to overwrite it.

1. Run `agenty-buddy --version` and `agenty-buddy list` to identify the installed CLI and supported destinations.
2. Find the original agent and scope (project or user). Back up **only** its existing `agenty-buddy` folder by moving it to a location outside every skill directory the host scans.
3. From the original project directory if applicable, preview installation with `agenty-buddy install --agent <name> --scope <project|user> --dry-run` (replace the placeholders). Repeat without `--dry-run` once the target is correct.
4. Check that `LIBRARY.md` and `library/catalog.json` exist in the new folder and confirm your host recognizes the updated skill once. Keep the backup until verification succeeds.

Do not place the backup inside a scanned skills folder or create a second installation in another scope by accident. If you use only the portable prompt, replace the old text with the current [PORTABLE-PROMPT.md](PORTABLE-PROMPT.md); no installation is needed.

## Repository structure

- [SKILL.md](SKILL.md): comprehensive operating playbook, category checklists, and quality gates
- [Application](references/application.md): native, desktop, application, API and CLI work
- [Web Design](references/web-design.md): public interfaces, design, motion and delivery
- [Model Routing](references/model-routing.md): supported-model selection and delegation prompts
- [Scenarios](examples/scenarios.md): illustrative expected behavior
- [Skill library](LIBRARY.md): installable companions and pinned skill recommendations
- [Compatibility](COMPATIBILITY.md): native host installation and manual usage
- [Portable prompt](PORTABLE-PROMPT.md): full self-contained instructions for text-only hosts
- [Exporter](scripts/export_prompt.py): offline, category-selective bundle generation
- [Validation](scripts/validate_skill.py): local structural checks and link validation
- [Contributing](CONTRIBUTING.md): changes and review

Run `python scripts/validate_skill.py` (Python 3.9+; standard library only) to verify package structure. This checks files and links, not actual model behavior.

[MIT License](LICENSE). Contributions and bug reports are welcome.

## FAQ

<details>
<summary><strong>What is Agenty Buddy? Is it an AI model?</strong></summary>

It is a reusable development workflow and skill library, not a model, chatbot service, browser extension or independent coding engine. It gives compatible agents structured instructions for planning, implementation, testing and review.
</details>

<details>
<summary><strong>Is it free? Do I need a subscription or API key?</strong></summary>

The project and its bundled skills are MIT-licensed and free to use, including commercially under the license terms. Your chosen AI provider, external tools or hosting may have their own fees, licenses or account requirements. Agenty Buddy itself does not require an API key.
</details>

<details>
<summary><strong>Which AI assistants can use it?</strong></summary>

The [compatibility guide](COMPATIBILITY.md) documents options for Codex, Claude Code, Grok Build, Grok SDK bots, Gemini CLI, GitHub Copilot and Cursor. Other hosts can use native Agent Skills if supported, or the portable prompt. Available tools, model selection and skill discovery vary by host and version.
</details>

<details>
<summary><strong>Can I use it in ChatGPT, Dot or Grok chat without installing anything?</strong></summary>

Yes. Attach or paste [PORTABLE-PROMPT.md](PORTABLE-PROMPT.md) into a compatible chat, then describe the task and constraints. If the host cannot read files, run builds or edit repositories, the skill cannot grant those capabilities.
</details>

<details>
<summary><strong>What is the difference between the main skill and the library?</strong></summary>

The main skill routes tasks and sets the overall quality workflow. The library contains specialized companions and recommendations for specific work. Installing the main skill includes the catalog, but not every companion or third-party skill.
</details>

<details>
<summary><strong>Which skills are ready without installation?</strong></summary>

All 12 bundled companions are prompt-ready. Run `agenty-buddy library list --ready` and `agenty-buddy library prompt <id>`, or read their text from [the catalog](LIBRARY.md). Existing host skills may also be usable without reinstalling, but check the host's inventory.
</details>

<details>
<summary><strong>Does it automatically install recommended skills?</strong></summary>

No. The recommender uses local category and keyword matching. Bundled installation is explicit; upstream entries are pinned references with optional setup instructions. Review the source, license, dependencies and scripts before selecting a third-party skill.
</details>

<details>
<summary><strong>What does “present on disk” mean?</strong></summary>

The CLI found a matching skill manifest in a known path. It does not establish that a cloud session sees that file, that the skill is enabled or that its revision is current. Confirm actual recognition in your agent.
</details>

<details>
<summary><strong>What is the difference between project and user scope?</strong></summary>

Project scope installs in the current project's supported skill directory. User scope installs in the host's documented home-directory path, where supported. Use one intended scope; native discovery rules still depend on the host. Preview with `--dry-run`.
</details>

<details>
<summary><strong>Do I need Node.js, Python or Git?</strong></summary>

No for simply reading/pasting Markdown. Node.js 20+ is required for the optional CLI. Python 3.9+ is required for the offline prompt exporter and structural validator. Git is optional if you download the ZIP or TGZ instead.
</details>

<details>
<summary><strong>Why does npm/npx report a missing package or block a remote archive?</strong></summary>

The package is distributed through GitHub Releases, not a name-only npm registry listing. Use the versioned TGZ URL in the installation section. npm 12 requires explicit command-scoped remote opt-in (`--allow-remote=root`); older npm versions can omit it. You can also verify the downloaded archive and use its local path.
</details>

<details>
<summary><strong>Why does the installer say the skill already exists?</strong></summary>

The installer will not overwrite an existing skill folder, even during a dry run. Follow [Updating an existing installation](#updating-an-existing-installation) to back up and reinstall into the same scope.
</details>

<details>
<summary><strong>I upgraded the CLI. Why is my agent still using the old instructions?</strong></summary>

Native copies are not linked to the CLI package. Back up the old folder outside skill discovery, reinstall in its original scope and verify the new catalog and host recognition. For plain chat, replace the old prompt.
</details>

<details>
<summary><strong>Can I force GPT-6.2 Sol or Astra?</strong></summary>

Only if the agent host actually offers the selected model and supports switching or delegation. Agenty Buddy cannot unlock models, override provider restrictions, change a subscription or guarantee a second reviewer. On other providers, choose a real supported model.
</details>

<details>
<summary><strong>Can I use it offline? Does it send my project anywhere?</strong></summary>

Reading the files, exporting prompts, listing skills and copying bundled skills work locally once downloaded. The Agenty Buddy CLI does not call a model or transmit project data. Your chosen AI host, package download, external tools and upstream installers have their own network and privacy behavior.
</details>

<details>
<summary><strong>Does Agenty Buddy guarantee better code, higher FPS or a successful deployment?</strong></summary>

No. It establishes acceptance criteria and encourages evidence-based verification, but outcomes depend on the actual model, project, hardware and available tools. Verify builds, real-device/browser performance and deployment separately; do not treat a checklist as proof.
</details>

<details>
<summary><strong>Can I customize it or combine it with other skills?</strong></summary>

Yes. Keep project-specific requirements and use complementary skills rather than loading conflicting workflows indiscriminately. The MIT license permits modifying and redistributing bundled content with the required notices. Separate upstream licenses still apply.
</details>

<details>
<summary><strong>How can I report a bug, suggest a skill or help the project?</strong></summary>

Open a [GitHub issue](https://github.com/tsdevfrostyts/agenty-buddy/issues) with your host/version, OS, scope, CLI version, exact command, expected behavior and a minimal sanitized reproduction. Never include tokens, passwords or confidential code. For contributions, read [CONTRIBUTING.md](CONTRIBUTING.md); optional support is available through the button at the top.
</details>
