# Licence

Code is licensed under the GNU Affero General Public License, version 3 or (at your option) any later version (SPDX: AGPL-3.0-or-later).

Before publishing:
1. Run `python3 tools/get-licence.py agpl` to download the official text into `COPYING` (needs internet; the FSF allows verbatim copies).
2. Run `python3 tools/apply-headers.py agpl "2026 Your Name"` to set the copyright holder in every file header.
3. Keep the "Source" link in the site footer pointing at your public repository (AGPL section 13).

To use GPLv3 instead, run both tools with `gpl`, change `license` in package.json, and drop the Source-link requirement (it still helps).

The name "Farweave" is a placeholder and is not cleared as a trade mark. See TRADEMARKS.md and CONTENT-LICENCE.md.
