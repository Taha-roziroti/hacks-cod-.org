import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { SITE_URL } from './config/site.mjs';
import { remarkAffiliate } from './scripts/remark-affiliate.mjs';
import { remarkContentCards } from './scripts/remark-content-cards.mjs';
import { remarkLinkCards } from './scripts/remark-link-cards.mjs';
import { remarkHeadingLinkCards } from './scripts/remark-heading-link-cards.mjs';
import { remarkListLinkCards } from './scripts/remark-list-link-cards.mjs';
import { remarkContentPlaceholders } from './scripts/remark-content-placeholders.mjs';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  redirects: {
    '/contact/': '/go/',
    '/support/': '/',
    '/cheats/': '/',
    '/cheats/lite/': '/',
    '/cheats/pro/': '/',
    '/cheats/elite/': '/',
    '/cheats/compare/': '/',
    '/best-cheats/': '/',
    '/pricing/': '/',
    '/skin-changer-cheats/': '/review/#skin-changer',
    '/cloud-dma/': '/review/#cloud-dma',
    '/utility/': '/review/#skin-changer',
    '/addon/': '/review/#game-accounts',
    '/trainer-alternatives/': '/',
    '/guides/cloud-dma-setup/': '/blog/guide-hosting/',
    '/cloud-dma-setup/': '/blog/guide-hosting/',
    '/guides/system-requirements/': '/blog/guide-hosting/',
    '/system-requirements/': '/blog/guide-hosting/',
    '/features/': '/blog/guide-module-a/',
    '/aim/': '/blog/guide-module-a/',
    '/esp/': '/blog/guide-module-b/',
    '/aimbot/': '/blog/guide-module-a/',
    '/weapon-control/': '/blog/guide-module-a/',
    '/requirements/': '/blog/guide-hosting/',
    '/feature-a/': '/blog/guide-module-a/',
    '/feature-b/': '/blog/guide-module-b/',
    '/blog/cheat-setup-guide/': '/blog/guide-hosting/',
    '/blog/cheat-features/': '/blog/guide-module-a/',
    '/blog/esp-explained/': '/blog/guide-module-b/',
    '/blog/anti-cheat-detection/': '/blog/guide-anti-cheat/',
    '/forum/cheat-compatibility/': '/forum/thread-compat-a/',
    '/forum/cheat-detection/': '/forum/thread-detection/',
    '/forum/cheat-troubleshooting/': '/forum/thread-accounts/',
  },
  markdown: {
    remarkPlugins: [
      remarkContentPlaceholders,
      remarkAffiliate,
      remarkContentCards,
      remarkLinkCards,
      remarkHeadingLinkCards,
      remarkListLinkCards,
    ],
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/go/'),
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: ['**/unslop/**'],
      },
    },
    build: {
      cssMinify: true,
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/gsap')) return 'vendor-gsap';
            if (id.includes('node_modules/lenis')) return 'vendor-lenis';
          },
        },
      },
    },
  },
});