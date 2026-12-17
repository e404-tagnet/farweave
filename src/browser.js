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

// Browser glue: hash routing, number-key navigation, theme toggle.
import { layout } from "./layout.js";
import { toHTML } from "./html.js";

export function mount(el, loadPage, opts = {}) {
  let current = { links: [] };
  async function show() {
    const route = (location.hash.replace(/^#\//, "") || "index");
    try {
      const page = await loadPage(route);
      current = layout(page, opts);
      el.innerHTML = toHTML(current, page.title || page.route);
      document.title = (page.title || page.route) + " | " + (opts.siteName || "Farweave");
    } catch (e) {
      el.innerHTML = '<main class="fw-page"><div class="fw-row"><span class="fw-st">// 404: no page at ' + route.replace(/[<>&]/g, "") + "</span></div></main>";
      current = { links: [] };
    }
  }
  window.addEventListener("hashchange", show);
  window.addEventListener("keydown", ev => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const hit = current.links.find(l => l.key === ev.key);
    if (hit) location.hash = "#/" + hit.to;
    if (ev.key === "t") toggleTheme();
  });
  show();
}

export function toggleTheme() {
  const d = document.documentElement;
  d.dataset.theme = d.dataset.theme === "light" ? "dark" : "light";
  try { localStorage.setItem("fw-theme", d.dataset.theme); } catch (_) {}
}

export function initTheme() {
  let t = null;
  try { t = localStorage.getItem("fw-theme"); } catch (_) {}
  document.documentElement.dataset.theme = t || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
}
