import { defineConfig } from 'astro/config';

export default defineConfig({
  // Public address of the site, e.g. https://example.com. Social preview images need it.
  site: process.env.SITE_URL || undefined,
  outDir: './build',
  devToolbar: { enabled: false },
});
