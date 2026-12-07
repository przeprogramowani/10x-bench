// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Statyczny build — idealny dla Cloudflare Workers (static assets)
// oraz Cloudflare Pages. Najnowsze odcinki i filmy są pobierane
// z feedów RSS/Atom w trakcie builda (z fallbackiem offline).
export default defineConfig({
  site: 'https://przeprogramowani.pl',
  output: 'static',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});