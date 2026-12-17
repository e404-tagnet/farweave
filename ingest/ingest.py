#!/usr/bin/env python3
# Copyright (C) 2026 e404-tagnet
# SPDX-License-Identifier: AGPL-3.0-or-later
#
# This file is part of Farweave (placeholder name).
#
# Farweave is free software: you can redistribute it and/or modify it under the
# terms of the GNU Affero General Public License as published by the Free Software
# Foundation, either version 3 of the License, or (at your option) any later version.
#
# Farweave is distributed in the hope that it will be useful, but WITHOUT ANY
# WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
# PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.
#
# You should have received a copy of the GNU Affero General Public License along with
# Farweave. If not, see <https://www.gnu.org/licenses/>.

"""Fetch RSS feeds listed in sources.json and write Farweave JSON pages.

Guard rails: a source is skipped unless it is enabled, records a licence and
attribution, and has reformatting_allowed set to true. Standard library only.
"""
import json, sys, re, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

def clean(s, n):
    s = re.sub(r"<[^>]+>", "", s or "")
    s = re.sub(r"\s+", " ", s).strip().replace('"', "'")
    return s[:n]

def parse_rss(xml_text, max_items):
    root = ET.fromstring(xml_text)
    out = []
    for item in root.iter("item"):
        t = clean(item.findtext("title"), 200)
        if t:
            out.append(t)
        if len(out) >= max_items:
            break
    return out

def build_page(src, headlines):
    blocks = [{"type": "heading", "text": src["title"]}]
    for i, h in enumerate(headlines, 1):
        blocks.append({"type": "field", "key": f"h{i}", "value": h, "source": clean(src["attribution"], 120)})
    blocks.append({"type": "links", "items": [{"label": "home", "to": "index"}]})
    return {"farweave": "0.1", "route": src["route"], "title": src["title"][:40],
            "updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ"), "grid": {"cols": 64}, "blocks": blocks}

def allowed(src):
    return (src.get("enabled") and src.get("reformatting_allowed") is True
            and src.get("licence", "").strip() and not src["licence"].startswith("RECORD")
            and src.get("attribution", "").strip())

def main():
    cfg = json.loads((ROOT / "ingest" / "sources.json").read_text())
    for src in cfg["sources"]:
        if not allowed(src):
            print("skip", src["id"], "(not enabled or terms not recorded)")
            continue
        req = urllib.request.Request(src["url"], headers={"User-Agent": "farweave-ingest/0.1"})
        with urllib.request.urlopen(req, timeout=20) as r:
            xml_text = r.read().decode("utf-8", "replace")
        page = build_page(src, parse_rss(xml_text, src.get("max_items", 8)))
        dest = ROOT / "pages" / (src["route"] + ".json")
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(json.dumps(page, indent=2) + "\n")
        print("wrote", dest)

if __name__ == "__main__":
    sys.exit(main())
