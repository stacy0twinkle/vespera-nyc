// @ts-check
import { defineConfig } from 'astro/config';

// Pure static build: `npm run build` → ./dist (no Node server needed).
export default defineConfig({
  output: 'static',
  // Keep every script in its own file (no inline <script>), so the CSP needs no 'unsafe-inline'.
  vite: { build: { assetsInlineLimit: 0 } },
});
