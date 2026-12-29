"""Local package structure checks; no network or model calls."""
from pathlib import Path
import re
import json
import sys
from urllib.parse import unquote
from export_prompt import render

ROOT = Path(__file__).resolve().parents[1]
required = (
    "SKILL.md", "README.md", "README.tr.md", "LICENSE",
    "CONTRIBUTING.md", "agents/openai.yaml",
    "references/application.md", "references/web-design.md",
    "references/model-routing.md", "examples/scenarios.md",
    ".github/FUNDING.yml", "COMPATIBILITY.md", "PORTABLE-PROMPT.md",
    "scripts/export_prompt.py", "LIBRARY.md", "library/catalog.json", "bin/library.mjs",
)
errors = []
for name in required:
    path = ROOT / name
    if not path.is_file() or not path.read_text(encoding="utf-8").strip():
        errors.append("Missing or empty: " + name)

if (ROOT / "SKILL.md").is_file():
    text = (ROOT / "SKILL.md").read_text(encoding="utf-8")
    match = re.match(r"^---\nname: agenty-buddy\ndescription: (.+)\n---\n", text)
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

# Check the expanded shared gates and cross-provider standalone export.
skill = ROOT / "SKILL.md"
if skill.is_file():
    data = skill.read_text(encoding="utf-8")
    for section in ("Always active: outcome, scope, continuity",
                    "Model selection and delegation", "Discovery, evidence",
                    "Implementation contract and repeated quality gates",
                    "Application development", "Web design and development",
                    "Cross-cutting development practices", "Release boundary",
                    "Completion and evidence"):
        if section not in data:
            errors.append("Missing operational section: " + section)

for readme in ("README.md", "README.tr.md"):
    path = ROOT / readme
    if path.is_file():
        data = path.read_text(encoding="utf-8").splitlines()
        card = 'href="https://buymeacoffee.com/tsdevfrostyts"'
        if len(data) < 3 or card not in data[2] or sum(card in line for line in data) != 1:
            errors.append(readme + ": funding card must appear once directly below title")

try:
    bundle = render("all")
    if (ROOT / "PORTABLE-PROMPT.md").read_text(encoding="utf-8") != bundle:
        errors.append("PORTABLE-PROMPT.md is out of sync with source")
    app = render("application")
    web = render("web")
    for result in (bundle, app, web, render("mixed")):
        if "GPT-6.2 Sol" not in result or "GPT-6.2 Astra" not in result:
            errors.append("Export missing optional model guidance")
    if "\n# Application development\n" not in app or "\n# Web design and development\n" in app:
        errors.append("Incorrect application reference export")
    if "\n# Web design and development\n" not in web or "\n# Application development\n" in web:
        errors.append("Incorrect web reference export")
except (OSError, ValueError) as exc:
    errors.append("Portable export validation: " + str(exc))

# Verify library structure, safe bundled paths, original skill manifests and
# pinned external metadata. Network verification is a separate review.
try:
    catalog = json.loads((ROOT / "library/catalog.json").read_text(encoding="utf-8"))
    if catalog.get("schemaVersion") != 1:
        errors.append("Unexpected library schema")
    categories = set(catalog.get("categories", []))
    ids = set()
    bundled = set()
    for entry in catalog["entries"]:
        ident = entry.get("id", "")
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", ident) or ident in ids:
            errors.append("Invalid or duplicate skill ID: " + ident)
        ids.add(ident)
        if not set(entry.get("categories", [])).issubset(categories) or not entry.get("keywords"):
            errors.append("Invalid category or keywords: " + ident)
        for field in ("title", "description", "note", "license", "skillName"):
            if not entry.get(field):
                errors.append("Missing field " + field + ": " + ident)
        expected_availability = "prompt-ready" if entry.get("kind") == "bundled" else "check-host"
        if entry.get("availability") != expected_availability:
            errors.append("Invalid readiness label: " + ident)
        if entry.get("kind") == "bundled":
            bundled.add(ident)
            expected = "library/bundled/" + ident
            if entry.get("path") != expected or entry.get("skillName") != ident:
                errors.append("Invalid bundled path/name: " + ident)
                continue
            directory = ROOT / expected
            manifest = directory / "SKILL.md"
            license = directory / "LICENSE"
            if not manifest.is_file() or not license.is_file() or directory.is_symlink():
                errors.append("Missing bundled files: " + ident)
                continue
            contents = manifest.read_text(encoding="utf-8")
            front = re.match(r"^---\nname: ([a-z0-9-]+)\ndescription: ([^\n]+)\n---\n", contents)
            if not front or front.group(1) != ident or len(front.group(2)) > 1024:
                errors.append("Invalid bundled SKILL.md: " + ident)
            if license.read_bytes() != (ROOT / "LICENSE").read_bytes():
                errors.append("Bundled license mismatch: " + ident)
            if set(p.name for p in directory.iterdir()) != {"SKILL.md", "LICENSE"}:
                errors.append("Unexpected bundled files: " + ident)
        elif entry.get("kind") == "upstream":
            repo, ref, path = (entry.get(k, "") for k in ("repo", "ref", "path"))
            if not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo) or not re.fullmatch(r"[0-9a-f]{40}",ref):
                errors.append("Unpinned upstream source: " + ident)
            if path.startswith("/") or ".." in path.split("/") or not path:
                errors.append("Invalid upstream skill path: " + ident)
            expected = f"https://github.com/{repo}/blob/{ref}/{path}/SKILL.md"
            if entry.get("source") != expected or not entry.get("licenseUrl","").startswith(f"https://github.com/{repo}/blob/{ref}/"):
                errors.append("Unpinned source/license link: " + ident)
        else:
            errors.append("Unknown library kind: " + ident)
    if {p.name for p in (ROOT/"library/bundled").iterdir() if p.is_dir()} != bundled:
        errors.append("Bundled catalog/directory mismatch")
    if not ids:
        errors.append("Empty library")
    guide = (ROOT/"LIBRARY.md").read_text(encoding="utf-8")
    for ident in ids:
        if f"`{ident}`" not in guide:
            errors.append("Library guide missing: " + ident)
    if "## Inlined skill library recommendations" not in render("all"):
        errors.append("Standalone library missing")
except (ValueError, OSError, KeyError, TypeError) as exc:
    errors.append("Library validation: " + str(exc))

if errors:
    print("\n".join(errors), file=sys.stderr)
    raise SystemExit(1)
print(f"PASS: {len(required)} required files; frontmatter, routed references, local links, model choices, funding placement, standalone exports and library catalog.")
