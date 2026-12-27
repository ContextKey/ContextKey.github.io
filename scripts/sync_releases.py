#!/usr/bin/env python3
"""Sync public GitHub Releases into Website/changelog.json.

Only promotes `latestCompleteTag` to a release once ALL required platforms
(macos, windows, linux) have compiled artifacts uploaded as release assets.
"""

import json
import sys
import urllib.request
from pathlib import Path

API_URL = "https://api.github.com/repos/ContextKey/ContextKey/releases?per_page=30"
REQUIRED_PLATFORMS = {"macos", "windows", "linux"}
CHANGELOG_PATH = Path(__file__).resolve().parent.parent / "changelog.json"


def detect_platforms(assets: list[dict]) -> list[str]:
    names = [str(a.get("name", "")).lower() for a in assets]
    found: list[str] = []
    if any(n.endswith(".dmg") or (n.endswith(".zip") and "macos" in n) for n in names):
        found.append("macos")
    if any(n.endswith(".exe") or n.endswith(".msi") for n in names):
        found.append("windows")
    if any(n.endswith(".deb") or n.endswith(".appimage") or n.endswith(".rpm") for n in names):
        found.append("linux")
    return found


def parse_bullets(body: str) -> list[dict]:
    items = []
    for raw in (body or "").splitlines():
        line = raw.strip()
        if line.startswith(("- ", "* ")):
            text = line[2:].strip()
            if not text:
                continue
            if ":" in text:
                head, rest = text.split(":", 1)
                t_val = head.strip("* ").strip()[:80]
                d_val = rest.strip()[:300]
            else:
                t_val = text[:80]
                d_val = text[:300]
            items.append({"t": {"en": t_val, "ru": t_val}, "d": {"en": d_val, "ru": d_val}})
        if len(items) >= 4:
            break
    return items


def main() -> None:
    req = urllib.request.Request(
        API_URL,
        headers={"Accept": "application/vnd.github+json", "User-Agent": "contextkey-site-sync"},
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        gh_releases = json.loads(resp.read().decode("utf-8"))

    if CHANGELOG_PATH.exists():
        data = json.loads(CHANGELOG_PATH.read_text(encoding="utf-8"))
    else:
        data = {"latestCompleteTag": "", "releases": []}

    existing = {r["tag"]: r for r in data.get("releases", []) if isinstance(r, dict) and r.get("tag")}
    changed = False
    latest_complete = data.get("latestCompleteTag", "")

    for rel in gh_releases:
        if rel.get("draft") or rel.get("prerelease"):
            continue
        tag = str(rel.get("tag_name") or "").strip()
        if not tag:
            continue
        platforms = detect_platforms(rel.get("assets") or [])
        complete = REQUIRED_PLATFORMS.issubset(set(platforms))
        date = str(rel.get("published_at") or "")[:10]

        if tag in existing:
            cur = existing[tag]
            if cur.get("platforms") != platforms or cur.get("complete") != complete:
                cur["platforms"] = platforms
                cur["complete"] = complete
                changed = True
        else:
            name = str(rel.get("name") or tag).strip()
            items = parse_bullets(rel.get("body") or "")
            new_entry = {
                "tag": tag,
                "date": date,
                "complete": complete,
                "platforms": platforms,
                "title": {"en": name, "ru": name},
                "items": items or [{"t": {"en": "Release", "ru": "Релиз"}, "d": {"en": name, "ru": name}}],
            }
            data["releases"].insert(0, new_entry)
            existing[tag] = new_entry
            changed = True

    # Pick the newest release that has ALL required platform binaries built
    for rel in gh_releases:
        if rel.get("draft") or rel.get("prerelease"):
            continue
        tag = str(rel.get("tag_name") or "").strip()
        if REQUIRED_PLATFORMS.issubset(set(detect_platforms(rel.get("assets") or []))):
            if tag != latest_complete:
                data["latestCompleteTag"] = tag
                changed = True
            break

    if changed:
        CHANGELOG_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Updated {CHANGELOG_PATH} (latestCompleteTag={data.get('latestCompleteTag')})")
    else:
        print("No changelog changes detected.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        sys.stderr.write(f"sync_releases warning: {exc}\n")
        sys.exit(0)
