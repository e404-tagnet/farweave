/* Copyright (C) 2026 e404-tagnet
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * This file is part of Farweave (placeholder name).
 *
 * Farweave is free software: you can redistribute it and/or modify it under the
 * terms of the GNU Affero General Public License as published by the Free Software
 * Foundation, either version 3 of the License, or (at your option) any later version.
 *
 * Farweave is distributed in the hope that it will be useful, but WITHOUT ANY
 * WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
 * PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License along with
 * Farweave. If not, see <https://www.gnu.org/licenses/>.
 */

import { layout, toHTML, wrap } from "../src/index.js";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

function walk(d) { return readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]); }
let n = 0;
for (const f of walk(new URL("../pages", import.meta.url).pathname).filter(f => f.endsWith(".json"))) {
  const page = JSON.parse(readFileSync(f, "utf8"));
  const r = layout(page);
  for (const segs of r.lines) {
    const len = segs.reduce((a, s) => a + s[1].length, 0);
    assert.ok(len <= r.cols + 4, f + ": line too long (" + len + ") " + JSON.stringify(segs));
  }
  const html = toHTML(r);
  assert.ok(!/<script/i.test(html), f + ": unescaped script tag");
  n++;
}
assert.deepEqual(wrap("aaa bbb ccc", 7), ["aaa bbb", "ccc"]);
assert.equal(wrap("x".repeat(10), 4).length, 3);
const evil = layout({ farweave: "0.1", route: "t", blocks: [{ type: "field", key: "k", value: "<img src=x onerror=alert(1)> & \"q\"" }] });
assert.ok(!toHTML(evil).includes("<img"));
console.log("ok: " + n + " pages laid out, escaping and wrapping verified");
