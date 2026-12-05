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

The menu lives in `src/data/menu.js` (category, name, description, price, tags `V`/`GF`,
`special`, `soldOut`). Edit it, commit and push — the site rebuilds with the new menu.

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
New → Blueprint → connect the repo. Render reads `render.yaml` (build `npm ci && npm run build`,
publish `./dist`) and applies the security headers (CSP, X-Frame-Options, nosniff, Referrer-Policy,
Permissions-Policy). Creating it manually as New → Static Site works too, but then add the headers
from `render.yaml` under *Settings → Headers*.

**Alternatives (same settings):**
- **Netlify:** Add new site → Import from Git → build `npm run build`, publish `dist`.
- **Cloudflare Pages:** Create → Pages → Connect to Git → framework preset *Astro* (build `npm run build`, output `dist`).
- **Vercel:** Import project → framework *Astro* is detected automatically.

Every push to `main` triggers a new deploy.

---

Photographs from Unsplash, used under the Unsplash License. © 2026 Vespera NYC
