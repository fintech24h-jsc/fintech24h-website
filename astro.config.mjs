import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import partytown from '@astrojs/partytown';
import cloudflare from '@astrojs/cloudflare';
import { fileURLToPath } from 'node:url';
import { injectCspHashes } from './scripts/csp-hashes.mjs';
import { patchPartytown } from './scripts/partytown-patch.mjs';

export default defineConfig({
  site: 'https://fintech24h.com',
  output: 'hybrid',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
  integrations: [
    tailwind({
      // Dùng global.css làm entry point chính — chứa @tailwind directives + @layer components
      configFile: './tailwind.config.mjs',
      applyBaseStyles: false,
    }),
    react(),
    partytown({
      config: {
        forward: ['dataLayer.push'],
      },
    }),
    sitemap({
      // `/blog` and `/dealmakers` are dynamic routes whose public canonical
      // URL does not end in a slash. Exclude Astro's static directory forms
      // (which redirect) and add only the canonical blog hub below.
      customPages: ['https://fintech24h.com/blog'],
      // The post/category sitemap is generated at runtime from WordPress, so
      // register it in the sitemap index as well as robots.txt.
      customSitemaps: ['https://fintech24h.com/sitemap-blog.xml'],
      // Case studies are excluded until the CMS exposes verified records.
      filter: (page) => !page.includes('/wp-admin')
        && !page.includes('/wp-json')
        && !page.includes('/case-studies')
        // Private product page for cloud/AI program reviewers: noindex, never in the sitemap.
        && !page.includes('/growth-os')
        && page !== 'https://fintech24h.com/blog/'
        && page !== 'https://fintech24h.com/dealmakers/',
      // Priority & changefreq per URL type — helps Google prioritize crawl budget
      serialize(item) {
        const url = item.url;
        // Homepage
        if (url === 'https://fintech24h.com/' || url === 'https://fintech24h.com') {
          return { ...item, changefreq: 'daily', priority: 1.0, lastmod: new Date().toISOString() };
        }
        // Individual service pages
        if (/\/services\/[^/]+\/?$/.test(url)) {
          return { ...item, changefreq: 'monthly', priority: 0.9 };
        }
        // Country/region SEO pillar pages — same crawl priority as a core service page
        if (
          url.includes('/blockchain-marketing-agency-vietnam') ||
          url.includes('/blockchain-marketing-agency-singapore') ||
          url.includes('/blockchain-marketing-agency-dubai') ||
          url.includes('/blockchain-marketing-agency-usa') ||
          url.includes('/blockchain-marketing-agency-europe')
        ) {
          return { ...item, changefreq: 'monthly', priority: 0.9 };
        }
        // DealMakers' Club — active revenue-driving campaign, not a static page
        if (/\/dealmakers\//.test(url)) {
          return { ...item, changefreq: 'weekly', priority: 0.9 };
        }
        // Services index
        if (/\/services\/?$/.test(url)) {
          return { ...item, changefreq: 'monthly', priority: 0.8 };
        }
        // Blog posts
        if (/\/blog\/[^/]+\/?$/.test(url) && !url.includes('/category/')) {
          return { ...item, changefreq: 'monthly', priority: 0.7 };
        }
        // Blog index
        if (/\/blog\/?$/.test(url)) {
          return { ...item, changefreq: 'weekly', priority: 0.8 };
        }
        // Case studies
        if (url.includes('/case-studies/')) {
          return { ...item, changefreq: 'monthly', priority: 0.7 };
        }
        // About & Contact
        if (url.includes('/about') || url.includes('/contact')) {
          return { ...item, changefreq: 'monthly', priority: 0.6 };
        }
        return { ...item, changefreq: 'monthly', priority: 0.5 };
      },
    }),
    // Must stay last: hashes the inline <script>s in the final static HTML
    // into dist/_headers (see scripts/csp-hashes.mjs).
    {
      name: 'csp-script-hashes',
      hooks: {
        'astro:build:done': ({ dir }) => {
          patchPartytown(fileURLToPath(dir));
          injectCspHashes(fileURLToPath(dir));
        },
      },
    },
  ],
  build: {
    assets: '_assets',
  },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
  vite: {
    build: {
      // Never inline Astro-processed <script>s into the HTML: external
      // /_assets/*.js files are allowed by the CSP's 'self', inline ones would
      // each need a hash (and _headers lines are capped at 2,000 chars).
      // Nothing in src/ imports images/fonts, so this only affects scripts.
      assetsInlineLimit: 0,
    },
    ssr: {
      noExternal: ['gsap'],
    },
  },
});
