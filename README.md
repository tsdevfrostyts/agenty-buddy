# Agenty Buddy

<a href="https://buymeacoffee.com/tsdevfrostyts"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee — support DevFrosty" width="180"></a>

**A portable development workflow for personal AI assistants and Dot-style agents.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) [Türkçe](README.tr.md)

Agenty Buddy is an independent, cross-provider, open-source **Agent Skill** by DevFrosty. It routes a development request into Application, Web Design, or Mixed work, offers a model choice when supported, and guides implementation, testing, review, and delivery. It is not an official OpenAI product or a model-switching plugin.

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
