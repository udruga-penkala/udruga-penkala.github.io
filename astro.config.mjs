import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Set PUBLIC_SITE_URL to the production domain (GitHub Pages, Cloudflare, or a custom domain).
const site = process.env.PUBLIC_SITE_URL || 'https://udruga-penkala.github.io';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: ['hr', 'en'],
    defaultLocale: 'hr',
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
