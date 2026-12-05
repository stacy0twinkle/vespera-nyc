// @ts-check
import { defineConfig } from 'astro/config';

// Pure static build: `npm run build` → ./dist (no Node server needed).
export default defineConfig({
  output: 'static',
});
