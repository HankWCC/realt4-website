import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://global.realt4.com',
  integrations: [tailwind()],
  outDir: 'dist',
  trailingSlash: 'always'
});
