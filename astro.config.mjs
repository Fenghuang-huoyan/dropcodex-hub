import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { hubConfig } from './src/config/hub.config.mjs';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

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

function listDirFiles(relDir, ext) {
  const absDir = path.join(ROOT_DIR, relDir);
  if (!fs.existsSync(absDir)) return [];
  return fs
    .readdirSync(absDir, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith(ext))
    .map((d) => `${relDir}/${d.name}`);
}

const GLOBAL_LATEST_ISO = (() => {
  const candidates = [
    'src/data/tools.registry.ts',
    'src/pages/games/index.astro',
    'src/pages/guides/index.astro',
    ...listDirFiles('src/pages', '.astro').filter(
      (p) => !['src/pages/404.astro', 'src/pages/about.astro', 'src/pages/contact.astro', 'src/pages/privacy.astro', 'src/pages/terms.astro'].includes(p),
    ),
    ...listDirFiles('src/data/topic-guides', '.ts'),
    ...listDirFiles('src/data/games', '.ts'),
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

/**
 * Post-build sitemap truth sync:
 * Reads rendered dist HTML <head> directly (driven by tools.registry.ts -> SiteLayout.astro)
 * and strips any URL whose HTML has <meta name="robots" content="...noindex..."> or an external/non-self canonical.
 * Zero handwritten slug lists in astro.config.mjs.
 */
function syncSitemapWithRenderedHtml() {
  return {
    name: 'sync-sitemap-with-rendered-html',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const distDir = fileURLToPath(dir);
        const xmlFiles = fs
          .readdirSync(distDir)
          .filter((f) => /^sitemap-\d+\.xml$/i.test(f));

        const isUrlIndexableHtml = (locUrl) => {
          let u;
          try {
            u = new URL(locUrl);
          } catch {
            return false;
          }
          const relPath = u.pathname.replace(/^\/+|\/+$/g, '');
          if (relPath === '404' || relPath === '404.html') return false;

          const htmlCandidates = relPath
            ? [path.join(distDir, relPath, 'index.html'), path.join(distDir, `${relPath}.html`)]
            : [path.join(distDir, 'index.html')];
          const htmlFile = htmlCandidates.find((p) => fs.existsSync(p));
          if (!htmlFile) return false;

          const raw = fs.readFileSync(htmlFile, 'utf8');
          const headMatch = raw.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
          const head = headMatch ? headMatch[1] : raw.slice(0, 8000);

          if (/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(head)) {
            return false;
          }
          if (/<meta\b[^>]*content=["'][^"']*noindex[^"']*["'][^>]*name=["']robots["']/i.test(head)) {
            return false;
          }

          const canonMatch = head.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)
            || head.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
          if (canonMatch) {
            try {
              const cu = new URL(canonMatch[1], hubConfig.siteUrl);
              const normLoc = `${u.origin}${u.pathname.replace(/\/+$/, '') || '/'}`;
              const normCanon = `${cu.origin}${cu.pathname.replace(/\/+$/, '') || '/'}`;
              if (normLoc !== normCanon) return false;
            } catch {
              return false;
            }
          }
          return true;
        };

        for (const xmlName of xmlFiles) {
          const xmlPath = path.join(distDir, xmlName);
          const xml = fs.readFileSync(xmlPath, 'utf8');
          let kept = 0;
          let dropped = 0;
          const cleaned = xml.replace(/<url>[\s\S]*?<\/url>/gi, (block) => {
            const locMatch = block.match(/<loc>([^<]+)<\/loc>/i);
            if (!locMatch) return '';
            if (isUrlIndexableHtml(locMatch[1].trim())) {
              kept += 1;
              return block;
            }
            dropped += 1;
            return '';
          });
          fs.writeFileSync(xmlPath, cleaned, 'utf8');
          console.log(`[sitemap-html-sync] ${xmlName}: kept ${kept} indexable URLs, stripped ${dropped} noindex/external-canonical URLs`);
        }
      },
    },
  };
}

export default defineConfig({
  site: hubConfig.siteUrl,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !new URL(page).pathname.startsWith('/404'),
      serialize: (item) => {
        item.lastmod = resolveUrlLastmod(item.url);
        return item;
      },
    }),
    syncSitemapWithRenderedHtml(),
  ],
});
