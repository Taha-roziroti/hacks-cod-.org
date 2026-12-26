import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { SITE_URL } from './config/site.mjs';
import { remarkAffiliate } from './scripts/remark-affiliate.mjs';
import { remarkContentCards } from './scripts/remark-content-cards.mjs';
import { remarkLinkCards } from './scripts/remark-link-cards.mjs';
import { remarkHeadingLinkCards } from './scripts/remark-heading-link-cards.mjs';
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
    '/best-mw4-cheats/': '/',
    '/best-cheats/': '/',
    '/mw4-cheats/': '/',
    '/pricing/': '/',
    '/skin-changer-cheats/': '/review/#skin-changer',
    '/game-accounts/': '/review/#game-accounts',
    '/cloud-dma/': '/review/#cloud-dma',
    '/hwid-spoofer/': '/review/#hwid-spoofer',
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
    '/r6-esp/': '/blog/guide-module-b/',
    '/r6-aimbot/': '/blog/guide-module-a/',
    '/r6-cheat-pricing/': '/',
    '/r6-cheat-requirements/': '/blog/guide-hosting/',
    '/feature-a/': '/blog/guide-module-a/',
    '/feature-b/': '/blog/guide-module-b/',
    '/blog/cheat-setup-guide/': '/blog/guide-hosting/',
    '/blog/cheat-features/': '/blog/guide-module-a/',
    '/blog/esp-explained/': '/blog/guide-module-b/',
    '/blog/anti-cheat-detection/': '/blog/guide-anti-cheat/',
    '/blog/mw4-cheat-features/': '/blog/guide-module-a/',
    '/blog/mw4-cheat-setup-guide/': '/blog/guide-hosting/',
    '/blog/mw4-esp-explained/': '/blog/guide-module-b/',
    '/blog/mw4-ricochet-detection/': '/blog/guide-anti-cheat/',
    '/apex-legends-cloud-dma/': '/review/#cloud-dma',
    '/apex-legends-hwid-spoofer/': '/review/#hwid-spoofer',
    '/apex-legends-skin-changer/': '/review/#skin-changer',
    '/apex-legends-game-accounts/': '/review/#game-accounts',
    '/apex-legends-cheats-review/': '/review/',
    '/forum/cheat-compatibility/': '/forum/cloud-dma-setup/',
    '/forum/cheat-detection/': '/forum/aimbot-smoothness-speed/',
    '/forum/cheat-troubleshooting/': '/forum/skin-changer-options/',
    '/forum/mw4-cheat-compatibility/': '/forum/cloud-dma-setup/',
    '/forum/mw4-cheat-detection/': '/forum/aimbot-smoothness-speed/',
    '/forum/mw4-cheat-troubleshooting/': '/forum/skin-changer-options/',
    '/forum/apex-cheat-detection-reports/': '/forum/aimbot-smoothness-speed/',
    '/forum/apex-cloud-dma-compatibility/': '/forum/cloud-dma-setup/',
    '/forum/apex-hwid-spoofer-compatibility/': '/forum/tpm-hwid-tool/',
    '/forum/apex-ban-appeal-questions/': '/forum/skin-changer-options/',
    '/forum/thread-detection/': '/forum/aimbot-smoothness-speed/',
    '/forum/thread-compat-a/': '/forum/cloud-dma-setup/',
    '/forum/thread-compat-b/': '/forum/tpm-hwid-tool/',
    '/forum/thread-accounts/': '/forum/skin-changer-options/',
    '/blog/apex-legends-javelin-anticheat-explained/': '/blog/guide-anti-cheat/',
    '/blog/can-you-get-banned-for-apex-legends-cheats/': '/blog/guide-policy/',
    '/blog/what-is-apex-legends-aimbot/': '/blog/guide-module-a/',
    '/blog/apex-legends-esp-explained/': '/blog/guide-module-b/',
    '/blog/what-is-cloud-dma/': '/blog/guide-hosting/',
    '/blog/apex-account-ban-vs-hwid-ban/': '/blog/guide-account-risk/',
  },
  markdown: {
    remarkPlugins: [
      remarkContentPlaceholders,
      remarkAffiliate,
      remarkContentCards,
      remarkLinkCards,
      remarkHeadingLinkCards,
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
      target: 'es2022',
      modulePreload: { polyfill: false },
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
  build: {
    inlineStylesheets: 'auto',
  },
});