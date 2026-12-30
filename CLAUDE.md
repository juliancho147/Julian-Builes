# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static, bilingual (ES/EN) personal portfolio for Julian Builes (Data & AI Architect). Three hand-written files — `index.html`, `styles.css`, `main.js` — with no build step, bundler, package manager, linter or tests. Open `index.html` directly or serve the folder (e.g. `python3 -m http.server`) to preview. The repo has no commits yet and the default branch is `main` (current local branch is `master`). `CV_Julian_Builes_DataArchitect_Optimized.pdf` is a standalone asset.

## Architecture

- **Content lives in `main.js`, not the HTML.** `index.html` is mostly empty shells with `data-i18n="section.key"` attributes. The `I18N` object (`es` / `en`) holds all copy; `render(lang)` fills `[data-i18n]` nodes via dotted-path lookup (`get`) and rebuilds the dynamic sections (projects marquee, tools marquee, contact offers, WhatsApp links, service map). **Any copy change must be made in both `es` and `en`**, and the two `items` arrays must stay the same length and order.
- **Services map** (`#build`): `I18N.<lang>.build.items` entries are `[title, description, tags]`. They are index-coupled to the `ICONS` and `POS` arrays (SVG paths and `[x%, y%]` node positions), so adding/removing a service requires updating all three. `drawFlow` draws a Catmull-Rom-style curve through `POS`; `drawLink` connects the selected node to the detail panel (disabled under the 1100px media query).
- **Projects** are `[sector, title, description, tags, url?]`; an optional 5th element renders a "Visit" link. Marquee tracks render their items twice (second copy `aria-hidden`) for the seamless CSS loop — preserve that pattern when editing `render`.
- **Tools marquee** uses `TOOLS` (`[name, devicon path, optional absolute url]`) with icons loaded from jsDelivr CDNs (devicon, lobehub icons).
- **Theming**: `data-theme="dark|light"` on `<html>`, set by an inline script in `<head>` (before CSS paints) from `localStorage`, toggled in `main.js`, which also syncs `<meta name="theme-color">`. Light-mode overrides are grouped at the bottom of `styles.css` under `:root[data-theme="light"]`; base tokens are in `:root` at the top.
- **Language** is persisted in `localStorage.lang`, falling back to `navigator.language`. Storage access is always wrapped in try/catch — keep that.
- Other behaviours in `main.js`: IntersectionObserver reveal for `[data-reveal]`, pointer-tracking `.glass` highlight (`bindGlass`), scroll progress bar + `[data-par]` parallax, random starfield (`#sky`), optional hero portrait that probes `assets/julian.{png,webp,jpg}` (`assets/` holds the education/certification logos used by the `edu` section; `assets/julian.webp` is the transparent-background hero portrait), and a GitHub public-repo count fetched from the API for user `juliancho147` (HTML ships a fallback value of 29).
- Contact details (email, WhatsApp number `WA_NUM`, LinkedIn/GitHub URLs) are hardcoded in `index.html` / `main.js`.
