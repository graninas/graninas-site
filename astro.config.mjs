// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://graninas.com',
  trailingSlash: 'always',
  redirects: {
    // Заполняется на этапе 4 (перенос URL):
    // '/лунное-сияние/': '/2026/07/24/лунное-сияние/',
  },
});

