import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { pruneCss } from './scripts/pruneCss.mjs'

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
    // A shared stylesheet blocks the first paint for an extra round trip:
    // about 350 ms on a mobile connection. Inline it and prune it per page.
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({ filter: url => !url.endsWith('/404') }),
    pruneCss(),
  ],
  vite: {
    build: {
      // Inline the page controller to skip its request. Search and quiz stay
      // in cacheable files.
      assetsInlineLimit: (_file, content) =>
        content.includes('data-read-count'),
    },
    plugins: [tailwindcss()],
  },
})
