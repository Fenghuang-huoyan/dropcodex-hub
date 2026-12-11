import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { hubConfig } from './src/config/hub.config.mjs';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

const NO_MAP_SLUGS = new Set([
  'marvel-rivals',
  'gta-6',
  'we-march-as-one',
  'hero-clash',
  'noble-fates',
  'below-the-stone',
  'no-asteroids',
  'warota',
  'dungeonbound',
  'age-of-spirits',
  'horde-of-distraction',
]);
const TRADING_SLUGS = new Set([]);

function latestMtimeIso(relPaths) {
  let maxMs = 0;
  for (const rel of relPaths) {
    const abs = path.join(ROOT_DIR, rel);
    if (fs.existsSync(abs)) {
      const st = fs.statSync(abs);
      if (st.mtimeMs > maxMs) maxMs = st.mtimeMs;
    }
  }
  return new Date(maxMs > 0 ? maxMs : Date.now()).toISOString();
}

const GLOBAL_LATEST_ISO = (() => {
  const candidates = [
    'src/pages/index.astro',
    'src/pages/guides/index.astro',
    'src/data/topic-guides/queens-domain.ts',
    'src/data/topic-guides/dungeonbound.ts',
    'src/data/topic-guides/enshrouded.ts',
    'src/data/games/enshrouded.ts',
  ];
  return latestMtimeIso(candidates);
})();

function resolveUrlLastmod(pageUrl) {
  try {
    const u = new URL(pageUrl);
    const parts = u.pathname.split('/').filter(Boolean);
    if (parts.length === 0) return GLOBAL_LATEST_ISO;
    const first = parts[0];
    if (['about', 'privacy', 'terms', 'contact'].includes(first)) {
      return latestMtimeIso([`src/pages/${first}.astro`]);
    }
    if (first === 'guides') {
      return GLOBAL_LATEST_ISO;
    }
    // /[game]/guides/[topic]/ or /[game]/*
    if (parts.length >= 3 && parts[1] === 'guides') {
      return latestMtimeIso([
        `src/data/topic-guides/${first}.ts`,
        'src/pages/[game]/guides/[topic].astro',
      ]);
    }
    return latestMtimeIso([
      `src/data/games/${first}.ts`,
      `src/data/topic-guides/${first}.ts`,
    ]);
  } catch {
    return GLOBAL_LATEST_ISO;
  }
}

export default defineConfig({
  site: hubConfig.siteUrl,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        const u = new URL(page);
        const parts = u.pathname.split('/').filter(Boolean);
        if (parts[0] === '404') return false;
        if (parts.length === 2) {
          const [slug, sub] = parts;
          if (sub === 'map' && NO_MAP_SLUGS.has(slug)) return false;
          if (sub === 'values' && !TRADING_SLUGS.has(slug)) return false;
        }
        return true;
      },
      serialize: (item) => {
        item.lastmod = resolveUrlLastmod(item.url);
        return item;
      },
    }),
  ],
});
