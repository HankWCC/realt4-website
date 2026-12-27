import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://realt4.com',
  integrations: [tailwind(), sitemap()],
  outDir: 'dist',
  trailingSlash: 'always'
});
