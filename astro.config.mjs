import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Replace with the production domain (Cloudflare Pages custom domain).
const site = process.env.PUBLIC_SITE_URL || 'https://udrugapenkala.example.com';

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
