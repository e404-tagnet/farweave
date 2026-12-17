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

"""Download the official licence text into COPYING and check it. Usage: get-licence.py [agpl|gpl]
The licence texts are published by the FSF at gnu.org and may be copied verbatim but not modified."""
import sys, urllib.request
from pathlib import Path
kind = (sys.argv[1] if len(sys.argv) > 1 else "agpl").lower()
urls = {"agpl": ("https://www.gnu.org/licenses/agpl-3.0.txt", "GNU AFFERO GENERAL PUBLIC LICENSE"),
        "gpl": ("https://www.gnu.org/licenses/gpl-3.0.txt", "GNU GENERAL PUBLIC LICENSE")}
url, title = urls[kind]
text = urllib.request.urlopen(url, timeout=30).read().decode("utf-8")
assert title in text[:400] and "Version 3, 19 November 2007" in text[:600], "unexpected licence text"
Path(__file__).resolve().parent.parent.joinpath("COPYING").write_text(text)
print("wrote COPYING (" + kind.upper() + "-3.0,", len(text), "chars). Now run tools/apply-headers.py", kind)
