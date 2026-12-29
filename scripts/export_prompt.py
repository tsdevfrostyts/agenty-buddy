"""Build a standalone, provider-neutral prompt from the canonical skill files."""
from pathlib import Path
import argparse
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
CATEGORIES = ("all", "application", "web", "mixed")


def render(category: str = "all") -> str:
    skill = (ROOT / "SKILL.md").read_text(encoding="utf-8")
    main = re.sub(r"^---\n.*?\n---\n\s*", "", skill, count=1, flags=re.S)
    if main == skill:
        raise ValueError("Invalid SKILL.md frontmatter")
    main = main.replace("[cross-agent compatibility](COMPATIBILITY.md)", "the repository's cross-agent guide")
    main = main.replace("[portable prompt](PORTABLE-PROMPT.md)", "this standalone prompt")
    main = main.replace("[skill library](LIBRARY.md)", "the inlined skill library below")
    main = main.replace("[catalog](library/catalog.json)", "the inlined catalog")
    refs = ["references/model-routing.md"]
    if category in ("all", "application", "mixed"):
        refs.append("references/application.md")
    if category in ("all", "web", "mixed"):
        refs.append("references/web-design.md")
    refs.append("examples/scenarios.md")
    # Preserve the complete main playbook; inline relevant references so a chat-only
    # host does not need network/file access. Replace resource links with titles.
    main = re.sub(r"\[([^\]]+)\]\((?:references|examples)/[^)]+\)", r"\1 (see included guidance where applicable)", main)
    parts = [
        "# Agenty Buddy — standalone instruction bundle",
        "Use this public guide for the requested development task. Follow the executing host's actual capabilities and permissions. Do not fetch other resources solely to load this guide.",
        f"Export category: {category}. Select the real requested category and apply the corresponding checklist.",
        main.strip(),
        "## Inlined references",
    ]
    for ref in refs:
        content = (ROOT / ref).read_text(encoding="utf-8").strip()
        content = content.replace("[compatibility guide](../COMPATIBILITY.md)", "included host-compatibility guidance in the repository")
        content = content.replace("[library](../LIBRARY.md)", "inlined skill library")
        parts.append(content)
    catalog = json.loads((ROOT / "library/catalog.json").read_text(encoding="utf-8"))
    entries = [e for e in catalog["entries"] if category in ("all", "mixed") or category in e["categories"]]
    parts.append("## Inlined skill library recommendations")
    parts.append("Optional specialist skills; recommend only what matches the task and actual host. Prompt-ready bundled skills can be used as text without native installation. Check your host’s actual available skills before installing anything; use already available skills directly. Upstream entries are source references, not included instructions. Review the source, terms, capabilities and authorization before use.")
    for entry in entries:
        parts.append(f'- {entry["id"]} [{entry["kind"]}; {entry["availability"]}] — {entry["title"]}: {entry["description"]} Source: {entry["source"]}')
    return "\n\n".join(parts) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--category", choices=CATEGORIES, default="all")
    parser.add_argument("--output", type=Path, help="New output file; omit to print to stdout")
    args = parser.parse_args()
    content = render(args.category)
    if args.output:
        # Do not overwrite a file by default; choose a fresh output filename.
        with args.output.open("x", encoding="utf-8", newline="\n") as target:
            target.write(content)
    else:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stdout.write(content)


if __name__ == "__main__":
    main()
