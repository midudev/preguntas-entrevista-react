import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://www.reactjs.wiki',
  output: 'static',
  trailingSlash: 'never',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  build: {
    concurrency: 10,
    // Cache shared styles across articles while keeping tiny styles inline.
    inlineStylesheets: 'auto',
  },
  integrations: [react(), sitemap({ filter: url => !url.endsWith('/404') })],
  vite: {
    // Keep the shared quiz controller in a cacheable, hashed file.
    build: { assetsInlineLimit: 1200 },
    plugins: [tailwindcss()],
  },
})
