"""Static checks for the built site at the repo root. No dependencies; runs locally and in CI.

The site's source is the Next.js app in site/. `npm run build` there writes site/out/, which is copied to the
repo root (Vercel serves the root as is, see vercel.json).

1. The four pages exist.
2. No em dashes, en dashes or emoji in the pages or the summary text.
3. Every local file a page references exists.
4. No competition rank is claimed anywhere on the site.

Usage: python scripts/check.py   (exit code 1 on any failure)
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ["index.html", "work.html", "lab.html", "about.html"]
failures = []

for name in PAGES:
    if not (ROOT / name).exists():
        failures.append(f"missing page: {name}")

texts = [ROOT / n for n in PAGES + ["404.html", "llms.txt"] if (ROOT / n).exists()]
for p in texts:
    for n, line in enumerate(p.read_text(encoding="utf-8").splitlines(), 1):
        bad = [c for c in line if c in "\u2013\u2014" or ord(c) >= 0x1F000]
        if bad:
            failures.append(f"{p.name}:{n}: dash or emoji {sorted(set(bad))!r}")

for name in PAGES:
    p = ROOT / name
    if not p.exists():
        continue
    page = p.read_text(encoding="utf-8")
    for ref in sorted(set(re.findall(r'(?:src|href|poster)="(/[^"#?:]*)"', page))):
        target = ROOT / ref.lstrip("/")
        if ref == "/" or target.exists() or target.with_suffix(".html").exists():
            continue
        failures.append(f"{name} references a missing file: {ref}")
    text = re.sub(r"<[^>]+>", " ", page)
    if re.search(r"\b(2nd|second) (place|on the (public )?leaderboard)|\btop \d+ ?%", text, re.I):
        failures.append(f"{name}: claims a competition rank")

for f in failures:
    print("FAIL", f)
print(f"{len(PAGES)} pages checked, {len(failures)} failure(s)")
sys.exit(1 if failures else 0)
