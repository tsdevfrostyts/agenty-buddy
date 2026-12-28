"""Local package structure checks; no network or model calls."""
from pathlib import Path
import re
import sys
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
required = (
    "SKILL.md", "README.md", "README.tr.md", "LICENSE",
    "CONTRIBUTING.md", "agents/openai.yaml",
    "references/application.md", "references/web-design.md",
    "references/model-routing.md", "examples/scenarios.md",
    ".github/FUNDING.yml",
)
errors = []
for name in required:
    path = ROOT / name
    if not path.is_file() or not path.read_text(encoding="utf-8").strip():
        errors.append("Missing or empty: " + name)

if (ROOT / "SKILL.md").is_file():
    text = (ROOT / "SKILL.md").read_text(encoding="utf-8")
    match = re.match(r"^---\nname: dot-buddy\ndescription: (.+)\n---\n", text)
    if not match or not (1 <= len(match.group(1)) <= 1024):
        errors.append("Invalid entrypoint frontmatter")
    for ref in ("references/application.md", "references/web-design.md",
                "references/model-routing.md"):
        if f"({ref})" not in text:
            errors.append("Missing routed reference: " + ref)

for f in sorted(ROOT.rglob("*.md")):
    if ".git" in f.relative_to(ROOT).parts:
        continue
    data = f.read_text(encoding="utf-8")
    for target in re.findall(r"\]\(([^)\s]+)\)", data):
        if target.startswith(("https://", "http://", "mailto:", "#")):
            continue
        path = (f.parent / unquote(target.split("#", 1)[0])).resolve()
        if not path.is_relative_to(ROOT) or not path.exists():
            errors.append(f"Broken or out-of-scope link: {f.relative_to(ROOT)} -> {target}")

for name in ("references/model-routing.md", "SKILL.md"):
    f = ROOT / name
    if f.is_file():
        content = f.read_text(encoding="utf-8")
        for label in ("GPT-6.2 Sol", "GPT-6.2 Astra", "Auto"):
            if label not in content:
                errors.append(f"{name}: missing model choice {label}")

if errors:
    print("\n".join(errors), file=sys.stderr)
    raise SystemExit(1)
print(f"PASS: {len(required)} required files; frontmatter, routed references, local links and model choices.")
