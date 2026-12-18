import { execFileSync } from 'node:child_process';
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

const EXCLUDED_SITEMAP_SLUGS = new Set([
  'gta-6',
  'warota',
  'we-march-as-one',
  'below-the-stone',
]);

// 0-click legacy 4-page template games: keep ONLY their unique /calculator/ page in Sitemap to eliminate duplicate overview/db/guide bloat
const CALC_ONLY_SITEMAP_SLUGS = new Set([
  'marvel-rivals',
  'no-asteroids',
  'noble-fates',
  'hero-clash',
]);

const gitTimeCache = new Map();

function gitLastCommitMs(rel) {
  if (gitTimeCache.has(rel)) return gitTimeCache.get(rel);
  let ms = 0;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', rel], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (out) {
      const parsed = Date.parse(out);
      if (!Number.isNaN(parsed)) ms = parsed;
    }
  } catch {
    ms = 0;
  }
  gitTimeCache.set(rel, ms);
  return ms;
}

function latestMtimeIso(relPaths) {
  let maxMs = 0;
  for (const rel of relPaths) {
    const gitMs = gitLastCommitMs(rel);
    if (gitMs > maxMs) {
      maxMs = gitMs;
      continue;
    }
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
    'src/data/tools.registry.ts',
    'src/pages/index.astro',
    'src/pages/games/index.astro',
    'src/pages/guides/index.astro',
    'src/pages/777-hero.astro',
    'src/pages/fire-up-the-stadium.astro',
    'src/pages/deforest-a-planet.astro',
    'src/data/topic-guides/queens-domain.ts',
    'src/data/topic-guides/dungeonbound.ts',
    'src/data/topic-guides/enshrouded.ts',
    'src/data/topic-guides/horde-of-distraction.ts',
    'src/data/topic-guides/age-of-spirits.ts',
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
    if (first === 'games') {
      return latestMtimeIso(['src/pages/games/index.astro', 'src/data/tools.registry.ts']);
    }
    if (first === 'guides') {
      return GLOBAL_LATEST_ISO;
    }
    if (parts.length === 1 && fs.existsSync(path.join(ROOT_DIR, `src/pages/${first}.astro`))) {
      return latestMtimeIso([`src/pages/${first}.astro`, 'src/data/tools.registry.ts']);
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
        if (parts[0] && EXCLUDED_SITEMAP_SLUGS.has(parts[0])) return false;
        if (parts[0] && CALC_ONLY_SITEMAP_SLUGS.has(parts[0]) && parts[1] !== 'calculator') return false;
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
