// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia `site` por tu dominio final (lo usan el sitemap y las etiquetas para redes).
export default defineConfig({
  site: 'https://juliu.guillermoml.com',
  integrations: [sitemap()],
});
