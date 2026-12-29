# Cross-agent compatibility

Agenty Buddy uses the open [Agent Skills specification](https://agentskills.io/specification): a directory named `agenty-buddy` containing a YAML-frontmatter `SKILL.md` and related Markdown resources. It does not need a particular provider, API key, MCP connector, model or custom tool. The optional `agents/openai.yaml` is UI metadata for hosts that understand it; other hosts can ignore it.

**Native loading, tool execution, subagents and model switching vary by host and version.** A compatible format is not proof that every product, account or plan implements it. No installation or model is automatically enabled by this repository.

## Optional Node CLI

Install the release package without a registry account:

```sh
npx --yes --allow-remote=root --package=https://github.com/tsdevfrostyts/agenty-buddy/releases/download/v1.1.0/agenty-buddy-1.1.0.tgz -- agenty-buddy install --agent grok --scope project --dry-run
```

npm 12 disables remote tarballs by default. The command-scoped `--allow-remote=root` opts into this explicitly chosen URL; omit it on older npm versions. Alternatively, download the TGZ, verify its SHA-256 against the release, and run `npx --yes --package=./agenty-buddy-1.1.0.tgz -- agenty-buddy list`. No permanent npm setting change is required. See [npm configuration](https://docs.npmjs.com/cli/v12/commands/npm-install/#allow-remote).

Remove `--dry-run` to install. For Claude use `--agent claude`, Grok Terminal `grok`, Grok Window `grok-window`, Grok SDK bot `grok-bot` (project scope only), Gemini `gemini`, Copilot `copilot`, Cursor `cursor`, Codex `codex`, or shared `agents`. Run `list` to see the built-in destinations. Project scope uses the current working directory; user scope uses the home directory with the documented paths. The installer refuses an existing skill and symlinked destination directories. It copies local files only; there are no model calls. Once the files exist, follow the host's actual skill discovery command.

## Choose a native installation

Clone or download the repository once and review its files. Use the CLI for the main skill or copy `SKILL.md`, `LICENSE`, `references/`, `examples/`, `agents/`, `COMPATIBILITY.md`, `PORTABLE-PROMPT.md`, `LIBRARY.md`, `library/catalog.json` and `scripts/export_prompt.py` into **one** supported destination named `agenty-buddy`. Do not copy `library/bundled/` under the native skill folder unless you intentionally want a host that scans recursively to discover those companions. Install each one separately using the [library guide](LIBRARY.md). Do not overwrite an existing skill without reviewing it. Project paths are relative to the target project; `~` is the user's home directory.

| Host | Project / local destination | Invocation / verification |
| --- | --- | --- |
| Codex / Agent Skills-compatible OpenAI tools | `.agents/skills/agenty-buddy/` or `~/.agents/skills/agenty-buddy/` | Invoke `$agenty-buddy` or select the skill in a host that exposes it. [Codex guidance](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex) |
| Claude Code | `.claude/skills/agenty-buddy/` or `~/.claude/skills/agenty-buddy/` | `/agenty-buddy` in a Claude Code session. [Official skills guide](https://code.claude.com/docs/en/skills) |
| Grok Build Terminal | `.grok/skills/agenty-buddy/` or `~/.grok/skills/agenty-buddy/` | `/agenty-buddy` or use its skill selector. [Official terminal skills guide](https://docs.grok.com/build/features/skills-plugins-marketplaces) |
| Grok Build Agents Window | `.agents/skills/agenty-buddy/` or `~/.agents/skills/agenty-buddy/`; see host docs for other paths | Select the skill or use `/agenty-buddy`. Cloud sync depends on settings and access. [Official agents window guide](https://docs.grok.com/build/agents-window/help/customization/skills) |
| Grok Bot / Agent SDK | Put this folder inside your bot at `bot/skills/agenty-buddy/` | Use the SDK's packaged skill discovery; keep sibling reference files. [Official SDK skills guide](https://docs.grok.com/build/agents-window/agent-sdk/reference/skills) |
| Gemini CLI | `.gemini/skills/agenty-buddy/` or `.agents/skills/agenty-buddy/` | Run `/skills list` to confirm discovery; use documented reload/activation. [Official Gemini CLI guide](https://geminicli.com/docs/cli/skills/) |
| GitHub Copilot (supported agents/CLI) | `.github/skills/agenty-buddy/` or `.agents/skills/agenty-buddy/` | Use the host skill discovery/invocation mechanism. [Official Copilot guide](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills) |
| Cursor and other Agent Skills-compatible hosts | Use their documented skill directory | Confirm skill discovery and invocation using host documentation. [Cursor skills overview](https://cursor.com/changelog/2-4) |

Example for reviewing the source outside native skill discovery before copying the selected files or running the CLI:

```sh
git clone --depth 1 https://github.com/tsdevfrostyts/agenty-buddy.git agenty-buddy-source
```

Copy the listed main skill files to the intended host path above, or use the Node CLI. For compatible Codex/Gemini/Copilot projects, `.agents/skills/agenty-buddy` is a shared convention. Do not assume all cloud-hosted sessions can see local personal files. Follow the host's sync/import process if one exists. Review the relevant host permissions instead of disabling safeguards.

## Plain chat, Grok chat, ChatGPT / Dot, custom bots, and other APIs

If an agent does not expose native skill folders, use [PORTABLE-PROMPT.md](PORTABLE-PROMPT.md). It contains the entrypoint, category references, and scenario examples together, with no file-reading dependency.

1. Attach the prompt file or paste its contents into a new task conversation, saved instructions, or your own authorized API instruction message, **if that host supports that mode**. If the platform supports only a short prompt, choose a category using the offline exporter below.
2. Add your task, target environment and constraints. For example: "Use the Agenty Buddy guide to improve my app's settings screen. Keep it in preview."
3. Ask the agent to state the selected category and available execution capabilities. It should offer only genuine model choices/permissions and distinguish recommendations from actions.
4. Provide only necessary project files. Never give a code agent secrets through a public prompt. A plain chat can advise and produce suggested patches but cannot build, operate a browser, spawn workers or publish unless the host actually grants those facilities.

For a custom Grok API bot, include the exported text as the appropriate instruction message if supported by the integration's API; select an actual Grok model rather than a GPT model alias. See [Grok API text generation](https://docs.grok.com/developers/model-capabilities/text/generate-text). The same method works with other providers that accept instruction text. Do not send private project data to a new provider without authorization. Follow current API docs; no key or paid call is required by Agenty Buddy itself.

## Offline category export

The default committed `PORTABLE-PROMPT.md` contains all categories. Generate a smaller context locally if needed, without model calls or dependencies:

```sh
python scripts/export_prompt.py --category application --output application-prompt.md
python scripts/export_prompt.py --category web --output web-prompt.md
python scripts/export_prompt.py --category mixed --output mixed-prompt.md
```

The exporter chooses reference sections; the main skill keeps the complete architecture and gates for continuity. The model selection stays provider-neutral: **GPT-6.2 Sol / Astra** are offered only if the executing host actually exposes them; otherwise choose real host models or operate in the current session. The skill does not unlock models.

## Smoke check

- Confirm the host recognizes `agenty-buddy` (when using a native installation).
- Give it a mixed application/website request and check the separate acceptance criteria.
- Request an unavailable model and verify it claims neither an imaginary switch nor imaginary worker.
- Ask for advice only and confirm it does not treat that as authorization to deploy.
- Run the local validator after editing this repository. This package is structurally validated against the common format; native runtime installation and model switching require testing in each host and are not asserted merely from documentation.
