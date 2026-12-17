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

"""Validate every pages/**/*.json against schema/page.schema.json (needs: pip install jsonschema)."""
import json, sys
from pathlib import Path
from jsonschema import Draft202012Validator
ROOT = Path(__file__).resolve().parent.parent
v = Draft202012Validator(json.loads((ROOT / "schema" / "page.schema.json").read_text()))
bad = 0
for p in sorted((ROOT / "pages").rglob("*.json")):
    errs = list(v.iter_errors(json.loads(p.read_text())))
    for e in errs:
        bad += 1
        print(p.relative_to(ROOT), "->", e.message[:120])
    if not errs:
        print("ok ", p.relative_to(ROOT))
sys.exit(1 if bad else 0)
