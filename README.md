# Siyabulela Ngcobo — Personal Website

Voice Over Artist & Public Speaker, Durban. Vanilla HTML, CSS and JS. No frameworks.

## Structure
- `css/variables.css` — all colours, fonts, spacing, plus the light and dark themes. **Edit only this file to change the theme.**
- `css/base.css` — reset and element defaults
- `css/layout.css` — container, sections, grids
- `css/components.css` — buttons, header, footer, WhatsApp button
- `js/main.js` — mobile menu, footer year
- `js/theme.js` — light/dark toggle, saved in localStorage (default: light)
- `assets/images`, `assets/audio` — media files

## Run locally
Open `index.html` in a browser, or run `npx serve` in this folder.

## Before launch
Contact details are set (WhatsApp 27738103176 and email). If they change, update them on every page.

## Build log
- [x] Setup: structure, variables, base, layout, header, footer, WhatsApp button
- [x] Home page, Voice Over page, About page
- [x] Speaking page, Contact page (form sends via WhatsApp, no backend)
- [x] Light mode (default) + dark mode toggle on every page