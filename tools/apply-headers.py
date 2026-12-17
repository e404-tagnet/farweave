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

"""Add or switch the licence header on every source file. Usage: apply-headers.py [agpl|gpl] "2026 Your Name"
Idempotent: replaces any existing Farweave header. Edit HOLDER before publishing."""
import sys, re
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
kind = (sys.argv[1] if len(sys.argv) > 1 else "agpl").lower()
holder = sys.argv[2] if len(sys.argv) > 2 else "2026 <COPYRIGHT HOLDER>"
name = "Affero General" if kind == "agpl" else "General"
spdx = "AGPL-3.0-or-later" if kind == "agpl" else "GPL-3.0-or-later"
body = [
 "Copyright (C) " + holder,
 "SPDX-License-Identifier: " + spdx,
 "",
 "This file is part of Farweave (placeholder name).",
 "",
 "Farweave is free software: you can redistribute it and/or modify it under the",
 "terms of the GNU " + name + " Public License as published by the Free Software",
 "Foundation, either version 3 of the License, or (at your option) any later version.",
 "",
 "Farweave is distributed in the hope that it will be useful, but WITHOUT ANY",
 "WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A",
 "PARTICULAR PURPOSE. See the GNU " + name + " Public License for more details.",
 "",
 "You should have received a copy of the GNU " + name + " Public License along with",
 "Farweave. If not, see <https://www.gnu.org/licenses/>.",
]
def header(ext):
    if ext in (".js", ".mjs", ".css"):
        return "/* " + "\n * ".join(body).replace(" * \n", " *\n") + "\n */\n"
    return "".join(("# " + l).rstrip() + "\n" for l in body)
MARK = re.compile(r"\A(?:/\* Copyright \(C\).*?\*/\n|(?:# Copyright \(C\).*?\n(?:#.*\n)*?# Farweave. If not, see <https://www.gnu.org/licenses/>.\n))", re.S)
for p in list(ROOT.glob("src/*.js")) + list(ROOT.glob("src/*.css")) + list(ROOT.glob("test/*.mjs")) + list(ROOT.glob("ingest/*.py")) + list(ROOT.glob("tools/*.py")):
    s = p.read_text()
    shebang = ""
    if s.startswith("#!"):
        shebang, s = s.split("\n", 1)[0] + "\n", s.split("\n", 1)[1]
    s = MARK.sub("", s).lstrip("\n")
    p.write_text(shebang + header(p.suffix) + "\n" + s)
    print("header ->", p.relative_to(ROOT))
