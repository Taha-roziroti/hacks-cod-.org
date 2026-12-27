# SEO Super Booster — [Site name] (`https://example.com`)

Neutral template notes. Replace placeholders before launch.

## Host and canonicals

- **Canonical host:** `example.com` in `config/site.mjs` → `SITE_URL` / `SITE_HOST`, mirrored in `src/data/site.ts` and `src/i18n` domain strings.
- **`functions/_middleware.js`:** 301 `http` → `https`, `www.` → canonical host.

## Social previews

- **`og:image` / `twitter:image`:** absolute `https://example.com/og/*.jpg` at **1200×630** (`BaseLayout.astro`).
- Regenerate with `node scripts/generate-seo-assets.mjs` (uses placeholder showcase masters).

## Structured data

- **`SITE_PURPOSE` / `SITE_ABOUT`:** placeholder copy in `src/data/site.ts`.
- **`Product` JSON-LD:** on indexable routes per `verify-seo.mjs`.

## Redirects

Keyword and legacy paths live in `scripts/redirects.mjs` and `public/_redirects`. Sync with `node scripts/sync-public-redirects.mjs`.

## Images

- Placeholder masters: `public/images/showcase/placeholder-16x9.webp`, `public/images/hero/placeholder-16x9.webp`.

## robots.txt

- `Sitemap: https://example.com/sitemap.xml`