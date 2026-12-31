import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Netlify sets URL to the site's primary address at build time.
  site: process.env.URL || 'http://localhost:4321',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !/\/(dziekujemy|spasibo|rahmat|danke|thank-you)\/$/.test(page) })],
  vite: { plugins: [tailwindcss()] },
});
