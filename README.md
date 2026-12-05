# Vespera — Mediterranean & Wood-Fired Kitchen

Demo website for an evening restaurant in the West Village, NYC. Built with **Astro** as a pure
static site (`output: 'static'`) — no server, deployable for free on any static host.

Cinematic scroll (Ken Burns hero, staggered blur-to-sharp reveals, sticky storytelling columns,
soft parallax) is implemented with native CSS + a tiny `IntersectionObserver` script, animating only
`transform` / `opacity`, with full `prefers-reduced-motion` support.

## Local development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # → dist/
npm run preview   # serve the built dist/
```

## Menu

- Default menu: `src/data/menu.js` (category, name, description, price, tags `V`/`GF`, `special`, `soldOut`).
- Live menu from Google Sheets (optional):
  1. Create a sheet with columns `category, name, description, price, tags, special, sold_out`.
     `category` must be one of: Starters, Handmade Pasta, Wood-Fired Mains, Sides, Desserts, Wine & Aperitifs.
     `special` / `sold_out`: `TRUE` / `FALSE`.
  2. File → Share → **Publish to web** → select the sheet → **Comma-separated values (.csv)** → Publish. Copy the URL.
  3. Copy `.env.example` to `.env` and set `PUBLIC_MENU_CSV_URL=<that URL>` (or set the same variable in your host's dashboard).
  4. Rebuild. The site renders the default menu instantly, then fetches the sheet in the browser on every visit,
     so price / “Sold Out” changes in the sheet appear without redeploying. If the sheet fails to load, the default menu stays.

## Publish to GitHub

1. Create an **empty** repository on GitHub (no README/.gitignore), e.g. `vespera-nyc`.
2. In this folder:

   ```bash
   git remote add origin https://github.com/<your-username>/vespera-nyc.git
   git branch -M main
   git push -u origin main
   ```

## Deploy as a free Static Site

**Render (Static Site — never sleeps):**
New → Static Site → connect the repo →
Build command `npm ci && npm run build`, Publish directory `dist` →
(optional) Environment → add `PUBLIC_MENU_CSV_URL` → Create Static Site.

**Alternatives (same settings):**
- **Netlify:** Add new site → Import from Git → build `npm run build`, publish `dist`.
- **Cloudflare Pages:** Create → Pages → Connect to Git → framework preset *Astro* (build `npm run build`, output `dist`).
- **Vercel:** Import project → framework *Astro* is detected automatically.

Every push to `main` triggers a new deploy.

---

Photographs from Unsplash, used under the Unsplash License. © 2026 Vespera NYC
