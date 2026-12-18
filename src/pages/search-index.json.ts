import type { APIRoute } from 'astro';
import { gamesRegistry } from '../data/games';
import { allTopicGuides } from '../data/topic-guides';

export const GET: APIRoute = () => {
  const omniIndex = [
    {
      gameSlug: '777-hero',
      label: '777 HERO — 324-Achievement Tracker, Hidden Hints & Odds Calculator',
      sub: '777 HERO ~The One Who Defies Time~ · 324 Steam Achievements, 304 Hidden Hints, Golem Heart Warning, Pachinko Odds',
      badge: 'NEW TOOL',
      href: '/777-hero/',
    },
    {
      gameSlug: 'fire-up-the-stadium',
      label: 'Fire Up the Stadium — 26-Achievement Tracker, 50 Stashes & 1.5x Corner Calc',
      sub: 'Fire Up the Stadium · 26 Steam Achievements, 50 Hidden Stashes, 5 Secret Vaults, 1.5x Corner Profit',
      badge: 'NEW TOOL',
      href: '/fire-up-the-stadium/',
    },
    {
      gameSlug: 'deforest-a-planet',
      label: 'Deforest a Planet — 42-Achievement Tracker & Speed Calculator',
      sub: 'Deforest a Planet · Verdance, Auburn, Ankhra, Thicket, Petalia, Rime, Kalahari, Amazonia, Cinder, Kepler',
      badge: 'NEW TOOL',
      href: '/deforest-a-planet/',
    },
    ...allTopicGuides.map((tg) => {
      const g = gamesRegistry.find((x) => x.slug === tg.gameSlug);
      return {
        gameSlug: tg.gameSlug,
        label: tg.h1,
        sub: `${g?.title ?? tg.gameSlug} · Verified Guide`,
        badge: 'HOT GUIDE',
        href: `/${tg.gameSlug}/guides/${tg.topicSlug}/`,
      };
    }),
    ...gamesRegistry.map((g) => ({
      gameSlug: g.slug,
      label: `${g.title} — ${g.seo?.calcCardTitle ?? 'Interactive Calculator'}`,
      sub: g.genre,
      badge: 'TOOL',
      href: `/${g.slug}/calculator/`,
    })),
    ...gamesRegistry.map((g) => ({
      gameSlug: g.slug,
      label: `${g.title} — Strategy & Formula Guide`,
      sub: `${g.statusBadge} · Worked Math & Roadmaps`,
      badge: 'GUIDE',
      href: `/${g.slug}/guide/`,
    })),
    ...gamesRegistry
      .filter((g) => g.hasRealMap !== false)
      .map((g) => ({
        gameSlug: g.slug,
        label: `${g.title} — Zone & Landmark Map`,
        sub: `${g.mapPins.length} verified landmarks`,
        badge: 'MAP',
        href: `/${g.slug}/map/`,
      })),
    ...gamesRegistry.flatMap((g) =>
      g.items.map((it) => ({
        gameSlug: g.slug,
        label: it.name,
        sub: `${g.title} · ${it.biomeOrSource}`,
        badge: it.rarity.toUpperCase(),
        href: it.recipe ? `/${g.slug}/calculator/?item=${it.id}` : `/${g.slug}/`,
      }))
    ),
    ...gamesRegistry
      .filter((g) => g.hasRealMap !== false)
      .flatMap((g) =>
        g.mapPins.map((p) => ({
          gameSlug: g.slug,
          label: p.title,
          sub: `${g.title} Map · (${p.xPercent}, ${p.yPercent})`,
          badge: p.category.toUpperCase(),
          href: `/${g.slug}/map/`,
        }))
      ),
    ...gamesRegistry.flatMap((g) =>
      (g.quickCodes || []).map((qc) => ({
        gameSlug: g.slug,
        label: `${qc.target} → ${qc.codeOrCombo}`,
        sub: `${g.title} · ${qc.regionOrUnlock}`,
        badge: qc.type.toUpperCase(),
        href: `/${g.slug}/`,
      }))
    ),
  ];

  return new Response(JSON.stringify(omniIndex), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
