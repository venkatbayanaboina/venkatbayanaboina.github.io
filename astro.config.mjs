// @ts-check
import { defineConfig } from 'astro/config';

// Deploying to GitHub Pages as the user site (repo: venkatbayanaboina.github.io).
// For a project repo instead (e.g. /portfolio), add: base: '/portfolio'
export default defineConfig({
  site: 'https://venkatbayanaboina.github.io',
  // Older Safari only supports -webkit-backdrop-filter, so keep both versions of the glass blur.
  vite: { build: { cssTarget: ['chrome111', 'firefox114', 'safari16.4'] } },
});
