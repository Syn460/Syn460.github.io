# Sayan Naskar - Portfolio

A hand-built, single-page portfolio for Sayan Naskar (Offensive Security Analyst) with a tactical "agent dossier" design: deep ink navy, warm paper, signal red blocks and mint live-telemetry accents. Barlow Condensed display type (heavy italics, outlined lines, angular clipped corners), Barlow body copy and JetBrains Mono labels. All visuals, the SN monogram and the hero dossier are original - the tactical-shooter look is inspiration only, with no third-party logos or artwork. No frameworks and no build step.

Live site: <https://syn460.github.io/>

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Section markup and all content (includes the inline SVG SN monogram) |
| `styles.css` | Design tokens, light/dark section rhythm, layout, animations, responsive rules |
| `script.js` | Digital rain, radar, event feed, meters, counters, card spotlight, dossier tilt, typing, nav, terminal |
| `assets/sayan.webp` | Portrait shown in the hero dossier |

## Run locally

Open `index.html` directly, or serve the folder:

```sh
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Design

- **Palette:** ink `#0f1923` family, paper `#ece8e1`, signal red `#ff4655`, with mint `#00f5d4` reserved for live terminal, radar and telemetry signals.
- **Rhythm:** dark hero, red ticker, light live-ops, dark about, light loadout, dark experience, light certifications, dark proof, red contact, dark footer.
- **Type:** Barlow Condensed 600-800 (with italics) for display, Barlow for body, JetBrains Mono for tactical labels and telemetry.
- **Motifs:** angled clip-path cards, slanted red accents, halftone/hazard-stripe blocks, outlined giant section numerals (`00`-`06`), stamped certificate badges.

## Highlights

- Fixed navy navigation with a red angled SN tile, numbered mobile drawer, section-aware active link, terminal button and red contact call to action.
- Hero: canvas glyph rain, oversized three-line title with an outlined third line, diagonal red slash, and a perspective-tilted agent dossier card with animated reticle, SN emblem, status chips and metrics.
- Live ops: self-typing terminal window, sweeping radar canvas, auto-updating event stream and four animated telemetry meters.
- Scroll reveals with staggered delays, animated stat counters, scroll progress bar, live latency jitter and a `//` marquee ticker.
- Cards respond to the pointer with a radial spotlight (`--mx` / `--my`); the hero dossier tilts toward the cursor on fine pointers.
- Interactive terminal overlay: click `>_` in the nav, use a contact button, or press the backtick key (`` ` ``). Try `help`, `whoami`, `certs`, `nmap` and `sudo hire-me`.
- Fully responsive from 320px up, keyboard accessible with visible focus rings, and respects `prefers-reduced-motion`.

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, Cloudflare Pages. Upload `index.html`, `styles.css`, `script.js` and the `assets/` folder as-is.

## Customize

- Content: edit the section markup in `index.html`.
- Logo and favicon: the SN monogram is an inline SVG in the nav mark and dossier, with a matching data-URI favicon in `<head>`.
- Colors and fonts: edit the tokens at the top of `styles.css` (`:root`), and the per-section overrides on `.section--light` and `.contact`.
- Spotlight and tilt: edit `initPointer` in `script.js` and the shared `::after` spotlight rule in `styles.css`.
- Live feed and telemetry: edit `events` in `initFeed` and the `data-min` / `data-max` attributes in `index.html`.
- Terminal commands: edit the `commands` object in `script.js`.
