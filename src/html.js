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

// Converts laid-out lines into accessible HTML. Real text stays in the DOM.

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = s => String(s).replace(/[&<>"']/g, c => ESC[c]);

export function toHTML(result, label = "Farweave page") {
  const rows = result.lines.map(segs => {
    if (!segs.length) return '<div class="fw-row">&nbsp;</div>';
    const inner = segs.map(([cls, text, href]) => {
      const t = esc(text).replace(/ /g, "&nbsp;");
      if (href) {
        const key = (result.links.find(l => "#/" + l.to === href) || {}).key || "";
        return '<a class="fw-' + cls + ' fw-link" href="' + esc(href) + '" data-key="' + esc(key) + '">' + t + "</a>";
      }
      return '<span class="fw-' + cls + '">' + t + "</span>";
    }).join("");
    return '<div class="fw-row">' + inner + "</div>";
  });
  return '<main class="fw-page" style="--fw-cols:' + result.cols + '" aria-label="' + esc(label) + '">' + rows.join("") + "</main>";
}
