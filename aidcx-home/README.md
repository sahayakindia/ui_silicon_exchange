# AIDCX — landing page (React + Vite) · 4 design options

## Run
```
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Design options
Same content, four different looks — colours, fonts, shapes, card styles and hero layout all change.

| # | Theme       | URL                 | Look |
|---|-------------|---------------------|------|
| 1 | Aurora      | `/?theme=aurora`    | Light, orange + blue, soft glass cards, split hero |
| 2 | Midnight    | `/?theme=midnight`  | Dark, neon cyan + violet glow, floating pill header, grid hero |
| 3 | Editorial   | `/?theme=editorial` | Minimal, serif headlines, sharp edges, centred hero with wide image |
| 4 | Silicon     | `/?theme=silicon`   | Tech grid, monospace accents, hard-edged cards, image-left hero |

Use the **Design options** picker (bottom-left) to switch live. The choice is kept in the URL, so you can send the client a link to one design.

### Shipping one design
In `src/redesign/themes.js`:
```js
export const DEFAULT_THEME = 'silicon'   // the chosen design
export const SHOW_SWITCHER = false       // hide the picker
```

## Structure (`src/redesign/`)
- `Redesign.jsx` — page order, theme state
- `themes.js` — list of designs, default, switcher on/off
- `themes.css` — **the 4 designs**: tokens (colours, fonts, radius, shadows) + layout overrides per theme
- `redesign.css` — shared component styles, all colours come from theme variables
- `content.js` — all copy, nav, roles, FAQ, demo evidence statuses (edit text here; shared by every design)
- `ThemeSwitcher.jsx` — the review picker
- `useReveal.js` — scroll-in animation for elements with `data-reveal`
- `sections/` — Header (⌘K search, mobile drawer), Hero, Stats + marquee, Problem/Solution, How it works + Evidence explorer + Projects, Roles + FAQ + CTA + Footer

### Adding a 5th design
Copy one `.rd[data-theme="…"]` block in `themes.css`, rename it, change the tokens, and add an entry to `THEMES` in `themes.js`.

## Notes
- Evidence statuses and readiness scores are **demo** values (labelled on the page). Replace `evidence` in `content.js` with API data.
- The email form only shows a thank-you message; connect `onSubmit` in `sections/Closing.jsx` to a backend.
- Several link targets (`/vendors`, `/contact`, `/privacy`, `/login`) are placeholders.
- Respects `prefers-reduced-motion`. Tested at 1440 and 390 px in all four designs: no horizontal scroll, no console errors.
