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

// Farweave layout engine (placeholder name). Pure functions, zero dependencies.
// Turns a page object into lines of [cssClass, text, href?] segments.

export const SCHEMA_VERSION = "0.1";

export function wrap(text, width) {
  const out = [];
  let cur = "";
  for (const word of String(text).split(/\s+/).filter(Boolean)) {
    if (word.length > width) {
      if (cur) { out.push(cur); cur = ""; }
      for (let i = 0; i < word.length; i += width) out.push(word.slice(i, i + width));
      continue;
    }
    if (!cur) cur = word;
    else if (cur.length + 1 + word.length <= width) cur += " " + word;
    else { out.push(cur); cur = word; }
  }
  if (cur) out.push(cur);
  return out.length ? out : [""];
}

export function layout(page, opts = {}) {
  const cols = opts.cols || (page.grid && page.grid.cols) || 64;
  const lines = [];
  const links = [];
  const L = (...segs) => lines.push(segs);
  let open = false;
  const close = () => { if (open) { L(["pn", "}"]); open = false; } };

  L(["cm", "/// " + page.route]);
  if (page.updated) L(["cm", "/// updated " + page.updated]);
  L();

  for (const b of page.blocks) {
    if (b.type === "heading") {
      close();
      if (lines.length > 3) L();
      L(["kw", "public class "], ["ty", b.text.toUpperCase().replace(/[^A-Z0-9_]+/g, "_")]);
      L(["pn", "{"]);
      open = true;
    } else if (b.type === "field") {
      const pre = "    string " + b.key + " = \"";
      const parts = wrap(b.value, Math.max(8, cols - pre.length - 2));
      parts.forEach((p, i) => {
        const last = i === parts.length - 1;
        if (i === 0) L(["kw", "    string "], ["fn", b.key], ["pn", " = "], ["st", "\"" + p + (last ? "\"" : "")], ["pn", last ? ";" : ""]);
        else L(["st", " ".repeat(pre.length - 1) + p + (last ? "\"" : "")], ["pn", last ? ";" : ""]);
      });
      if (b.source) L(["cm", "    // source: " + b.source]);
    } else if (b.type === "text") {
      const parts = wrap(b.text, cols - 8);
      parts.forEach((p, i) => L(["cm", (i === 0 ? "    /* " : "       ") + p + (i === parts.length - 1 ? " */" : "")]));
    } else if (b.type === "note") {
      wrap(b.text, cols - 7).forEach(p => L(["cm", "    // " + p]));
    } else if (b.type === "links") {
      close();
      L();
      for (const it of b.items) {
        links.push({ key: String(links.length + 1), label: it.label, to: it.to });
        L(["nm", "[" + links.length + "] "], ["fn", it.label, "#/" + it.to]);
      }
    }
  }
  close();
  return { lines, links, cols };
}
