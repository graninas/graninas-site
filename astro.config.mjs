// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://graninas.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Старую страницу-редирект «Лунного сияния» в sitemap не включаем (она noindex);
      // новое произведение с датированным URL остаётся в карте сайта.
      filter: (page) => decodeURIComponent(new URL(page).pathname) !== '/лунное-сияние/',
    }),
  ],
  redirects: {
  },
});


