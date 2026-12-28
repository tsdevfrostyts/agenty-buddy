"""Build a standalone, provider-neutral prompt from the canonical skill files."""
from pathlib import Path
import argparse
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
        parts.append(content)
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
