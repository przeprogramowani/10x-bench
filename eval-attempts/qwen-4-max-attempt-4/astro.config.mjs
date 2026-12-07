// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Static output (default) — idealny dla Cloudflare Pages.
// https://astro.build/config
export default defineConfig({
  site: 'https://przeprogramowani.pl',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});