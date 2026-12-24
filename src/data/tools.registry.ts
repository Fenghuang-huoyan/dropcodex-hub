import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { gamesRegistry, type GameModule } from './games';
import { allGameGuides, type GameGuide } from './guides';
import { allTopicGuides, type TopicGuide } from './topic-guides';

const ASSET_HASH_CACHE = new Map<string, string>();

/**
 * Appends an 8-char MD5 content fingerprint (?v=xxxxxxxx) to any /public asset path at build time.
 * Keeps 30-day browser cache speed for unchanged images while guaranteeing instant cache-busting whenever an image file is updated.
 */
export function versionedPublicAsset(publicPath: string): string {
  if (!publicPath || !publicPath.startsWith('/') || publicPath.includes('?')) return publicPath;
  const cached = ASSET_HASH_CACHE.get(publicPath);
  if (cached) return cached;
  try {
    const abs = path.join(process.cwd(), 'public', publicPath.replace(/^\/+/, ''));
    const buf = fs.readFileSync(abs);
    const hash = createHash('md5').update(buf).digest('hex').slice(0, 8);
    const versioned = `${publicPath}?v=${hash}`;
    ASSET_HASH_CACHE.set(publicPath, versioned);
    return versioned;
  } catch {
    return publicPath;
  }
}

export type RegistryEntryKind = 'tool' | 'hub';
export type RegistryFilterGroup = 'tracker' | 'calculator' | 'hub';

export interface ToolRegistryEntry {
  slug: string;
  /** 'tool' = standalone single-page tool; 'hub' = legacy game hub or standalone legacy calculator */
  kind: RegistryEntryKind;
  /** Where this entry renders on the homepage ('tools' = top 4-col Game Tools grid; 'hubs' = bottom More Game Hubs; 'none' = isolated) */
  homeSection: 'tools' | 'hubs' | 'none';
  /** Category filter bucket on /games/ */
  filterGroup: RegistryFilterGroup;
  typeBadge: string;
  gameTitle: string;
  shortTitle: string;
  toolTitle: string;
  cardSubtitle: string;
  href: string;
  cover: string;
  steamAppId: number;
  platform: 'PC (Steam)' | 'Mobile / Cross-Platform' | 'Console';
  /** ISO YYYY-MM-DD launch date on DropCodex — drives automatic 30-day NEW badge */
  launchedAt: string;
  /** ISO YYYY-MM-DD last data check date */
  verifiedAt: string;
  verifiedDisplay: string;
  versionLabel: string;
  summary: string;
  searchKeywords: string;
  /** Only indexable === true entries may appear on /, /games/, /guides/, search-index.json, or bottom cross-links */
  indexable: boolean;
  /** Whether /<slug>/ root overview & /<slug>/database/ are indexable on dropcodex.com */
  hasIndexableHub: boolean;
  /** Whether /<slug>/guide/ and /<slug>/guides/* are indexable on dropcodex.com */
  hasIndexableGuide: boolean;
  /** Reason if isolated from public directories */
  isolationReason?: 'external-canonical' | 'noindex';
  /** External canonical resolver when isolationReason === 'external-canonical' */
  externalCanonical?: (pathname: string) => string;
}

export const BRAND_OG_IMAGE = versionedPublicAsset('/images/og-dropcodex.png');
export const TOPUP_ALLOWED_SLUGS = new Set(['marvel-rivals', 'hero-clash', 'age-of-spirits']);

const RAW_TOOLS_REGISTRY: ToolRegistryEntry[] = [
  // =========================================================================
  // 1. NEW STANDALONE SINGLE-PAGE PC GAME TOOLS (ToolLayout — 4-col Home grid)
  // =========================================================================
  {
    slug: 'politics-tycoon-corrupt-state',
    kind: 'tool',
    homeSection: 'tools',
    filterGroup: 'calculator',
    typeBadge: 'Tender & Heat Calc',
    gameTitle: 'Politics Tycoon: Corrupt State',
    shortTitle: 'Corrupt State',
    toolTitle: 'Tender Profit, Prosecutor Heat (70-Pt) & Doranta Empire Tracker',
    cardSubtitle: 'Tender Profit · Heat Calc · 12 Tickers & 5 Endings',
    href: '/politics-tycoon-corrupt-state/',
    cover: '/images/politics-tycoon-corrupt-state/header.jpg',
    steamAppId: 5624770,
    platform: 'PC (Steam)',
    launchedAt: '2026-12-24',
    verifiedAt: '2026-12-24',
    verifiedDisplay: 'Dec 24, 2026',
    versionLabel: 'Steam App 5624770 · Launch / Demo',
    summary:
      'Calculate public tender net profit, Substandard 2% quarterly collapse risk, and Prosecutor Heat toward the 70-point indictment limit, plus track all 6 ranks, 8 Doranta regions, 12 stock tickers, and 5 endings.',
    searchKeywords:
      'politics tycoon corrupt state doranta mirdessa public tenders substandard materials 2 percent collapse risk ghost project consortium prosecutor heat indictment 70 points lawyers 15 percent 12 stock tickers ntrl dlmr skar brsk ostb klvd ltsa rvnd hlvk trvn prsk wlmr clean hands ending shadow president',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },
  {
    slug: 'datacenter-tycoon',
    kind: 'tool',
    homeSection: 'tools',
    filterGroup: 'tracker',
    typeBadge: 'Tracker & Calc',
    gameTitle: 'DataCenter Tycoon',
    shortTitle: 'DataCenter Tycoon',
    toolTitle: '53-Achievement Tracker, Power/Cooling & 99.5% SLA Calculator',
    cardSubtitle: '53 Achievements · Power/Cooling · SLA Calc',
    href: '/datacenter-tycoon/',
    cover: '/images/datacenter-tycoon/header.jpg',
    steamAppId: 5458740,
    platform: 'PC (Steam)',
    launchedAt: '2026-12-24',
    verifiedAt: '2026-12-24',
    verifiedDisplay: 'Dec 24, 2026',
    versionLabel: 'Steam App 5458740 · Update 1.0.2b',
    summary:
      'Track all 53 DataCenter Tycoon Steam achievements and 4 facility upgrades, plus calculate rack power load, cooling headroom, and 99.5% SLA downtime budgets.',
    searchKeywords:
      'datacenter tycoon data center tycoon 53 steam achievements cooling tower layout sla five nines micro reactor immersion tank raid boss power cooling calculator',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },
  {
    slug: 'put-out-the-sun',
    kind: 'tool',
    homeSection: 'tools',
    filterGroup: 'tracker',
    typeBadge: 'Achievement Tracker',
    gameTitle: 'Put Out The Sun',
    shortTitle: 'Put Out The Sun',
    toolTitle: '21-Achievement Tracker, 5 Stations/24 Turrets & Roulette Odds Calc',
    cardSubtitle: '21 Achievements · 24 Turrets · Roulette Odds',
    href: '/put-out-the-sun/',
    cover: '/images/put-out-the-sun/header.jpg',
    steamAppId: 5575420,
    platform: 'PC (Steam)',
    launchedAt: '2026-12-24',
    verifiedAt: '2026-12-24',
    verifiedDisplay: 'Dec 24, 2026',
    versionLabel: 'Steam App 5575420 · v1.0 Launch',
    summary:
      'Track all 21 Put Out The Sun Steam achievements, 5 stations, 8 water drones, and 24 turrets, plus estimate Green Zero roulette odds and sun-cooling clear time.',
    searchKeywords:
      'put out the sun 21 steam achievements hidden achievements triple wombo combo green zero roulette 24 water turrets 8 water drones 5 stations lone star full crew',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },
  {
    slug: 'quadrillion-carrots',
    kind: 'tool',
    homeSection: 'tools',
    filterGroup: 'tracker',
    typeBadge: 'Achievement Tracker',
    gameTitle: 'Quadrillion Carrots',
    shortTitle: 'Quadrillion Carrots',
    toolTitle: '32-Achievement Tracker, 7-Zone Clear & 10-Figurine Checklist',
    cardSubtitle: '32 Achievements · 7 Zones · 10 Figurines',
    href: '/quadrillion-carrots/',
    cover: '/images/quadrillion-carrots/header.jpg',
    steamAppId: 5152560,
    platform: 'PC (Steam)',
    launchedAt: '2026-12-23',
    verifiedAt: '2026-12-23',
    verifiedDisplay: 'Dec 23, 2026',
    versionLabel: 'Steam App 5152560 · v1.0 Launch',
    summary:
      'Track all 32 Steam achievements, 7 carrot-clearing zones, and 10 collectible carrot figurines, plus estimate harvest and robot delivery clear times.',
    searchKeywords:
      'quadrillion carrots 32 steam achievements 10 carrot figurines skylight cave terraced hills clearing maze leaping heights great gate robot upgrade calculator',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },
  {
    slug: 'astrovein',
    kind: 'tool',
    homeSection: 'hubs',
    filterGroup: 'calculator',
    typeBadge: 'Power & Mining Calc',
    gameTitle: 'Astrovein',
    shortTitle: 'Astrovein',
    toolTitle: 'Power Routing Calc, Cargo Raid Timer & 15-Weapon Tech Tracker',
    cardSubtitle: '4-Rail Power · Cargo Timer · 15 Weapons',
    href: '/astrovein/',
    cover: '/images/astrovein/header.jpg',
    steamAppId: 5250940,
    platform: 'PC (Steam)',
    launchedAt: '2026-12-21',
    verifiedAt: '2026-12-21',
    verifiedDisplay: 'Dec 21, 2026',
    versionLabel: 'Steam App 5250940 · Launch / Demo 1.0.3',
    summary:
      'Balance Mining, Weapon, Shield, and Repair power sliders, time your cargo hold fill before alien warships strike, and track all 15 weapon tech chain unlocks, 4 captains, and 17 ores.',
    searchKeywords:
      'astrovein power routing calculator mining weapon shield repair cargo hold timer offline stance balanced greedy escort weapon tech chains ore laser giga laser mass railgun siege driver seeker missiles plasma lance starheart cannon photon torpedo helios beam captains chen vera zizi kale kepler-22b proxima reach 17 ores',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },
  {
    slug: 'alices-desktop-adventure',
    kind: 'tool',
    homeSection: 'hubs',
    filterGroup: 'tracker',
    typeBadge: 'Achievement Tracker',
    gameTitle: "Alice's Desktop Adventure",
    shortTitle: "Alice's Desktop Adventure",
    toolTitle: '33-Achievement Tracker, Stage 1–40 Checklist & Idle Forge Calc',
    cardSubtitle: '33 Achievements · Stage 1–40 · Cycles 2–5',
    href: '/alices-desktop-adventure/',
    cover: '/images/alices-desktop-adventure/header.jpg',
    steamAppId: 4828800,
    platform: 'PC (Steam)',
    launchedAt: '2026-12-21',
    verifiedAt: '2026-12-21',
    verifiedDisplay: 'Dec 21, 2026',
    versionLabel: 'Steam App 4828800 · v1.0 Launch',
    summary:
      'Track all 26 Steam achievements and Stage 1–40 milestones (Elites, Bosses, and Forge/Material clears), plus estimate idle time for forging stones and gold.',
    searchKeywords:
      'alices desktop adventure alice desktop adventure 26 steam achievements stage 40 idle rpg forging stones salvage shop calculator',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },
  {
    slug: '777-hero',
    kind: 'tool',
    homeSection: 'hubs',
    filterGroup: 'tracker',
    typeBadge: 'Achievement Tracker',
    gameTitle: '777 HERO ~The One Who Defies Time~',
    shortTitle: '777 HERO',
    toolTitle: '324-Achievement Tracker, Hidden Hints & Odds Calculator',
    cardSubtitle: '324 Achievements · 304 Hidden Hints · Odds Calc',
    href: '/777-hero/',
    cover: '/images/777-hero/header.jpg',
    steamAppId: 5457010,
    platform: 'PC (Steam)',
    launchedAt: '2026-12-18',
    verifiedAt: '2026-12-18',
    verifiedDisplay: 'Dec 18, 2026',
    versionLabel: 'Steam App 5457010 · v1.0 Launch',
    summary:
      'Track all 324 Steam achievements with a spoiler toggle for 304 hidden hints, Golem\'s Heart lock warning, and pachinko dry-streak odds.',
    searchKeywords:
      '777 hero the one who defies time 324 steam achievements 304 hidden hints golem heart pachinko rush odds calculator',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },
  {
    slug: 'fire-up-the-stadium',
    kind: 'tool',
    homeSection: 'hubs',
    filterGroup: 'tracker',
    typeBadge: 'Achievement Tracker',
    gameTitle: 'Fire Up the Stadium',
    shortTitle: 'Fire Up the Stadium',
    toolTitle: '26-Achievement Tracker, 50 Stashes & 1.5x Corner Profit Calc',
    cardSubtitle: '26 Achievements · 50 Stashes · 1.5x Corner Calc',
    href: '/fire-up-the-stadium/',
    cover: '/images/fire-up-the-stadium/header.jpg',
    steamAppId: 5563270,
    platform: 'PC (Steam)',
    launchedAt: '2026-12-18',
    verifiedAt: '2026-12-18',
    verifiedDisplay: 'Dec 18, 2026',
    versionLabel: 'Steam App 5563270 · Update 1.0.2',
    summary:
      'Check off all 26 Steam achievements, count 50 hidden stashes and 5 secret rooms, and calculate 1.5x corner zone automation income.',
    searchKeywords:
      'fire up the stadium 26 steam achievements 50 hidden stashes 5 secret rooms 1.5x corner zone automation profit calculator',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },
  {
    slug: 'deforest-a-planet',
    kind: 'tool',
    homeSection: 'hubs',
    filterGroup: 'tracker',
    typeBadge: 'Achievement Tracker',
    gameTitle: 'Deforest a Planet',
    shortTitle: 'Deforest a Planet',
    toolTitle: '42-Achievement Tracker & Walk vs Chop Speed Calculator',
    cardSubtitle: '42 Achievements · 10 Planets · Speed Calc',
    href: '/deforest-a-planet/',
    cover: '/images/deforest-a-planet/header.jpg',
    steamAppId: 5326060,
    platform: 'PC (Steam)',
    launchedAt: '2026-12-17',
    verifiedAt: '2026-12-17',
    verifiedDisplay: 'Dec 17, 2026',
    versionLabel: 'Steam App 5326060 · v1.0 Launch',
    summary:
      'Track all 42 Steam achievements across 10 planets (Verdance to Kepler) and find whether Walk Speed or Axe Power bottlenecks Fast clears.',
    searchKeywords:
      'deforest a planet 42 steam achievements verdance auburn ankhra thicket petalia rime kalahari amazonia cinder kepler speed calculator',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },

  // =========================================================================
  // 2. INDEXABLE PC SINGLE-PAGE CALCULATOR (Now in More Game Hubs so Home top 4-col grid stays a clean 4-card row)
  // =========================================================================
  {
    slug: 'no-asteroids',
    kind: 'hub',
    homeSection: 'hubs',
    filterGroup: 'calculator',
    typeBadge: 'Calculator',
    gameTitle: 'No Asteroids',
    shortTitle: 'No Asteroids',
    toolTitle: 'Hit Power Hardness Gate & Market Glut Calculator',
    cardSubtitle: 'Hardness Breakpoints · Neutronium Glut Calc',
    href: '/no-asteroids/calculator/',
    cover: '/images/games/no-asteroids/header.jpg',
    steamAppId: 3563050,
    platform: 'PC (Steam)',
    launchedAt: '2026-11-10',
    verifiedAt: '2026-12-11',
    verifiedDisplay: 'Dec 11, 2026',
    versionLabel: 'Update 1.0.16',
    summary:
      'Calculate mining tool Hit Power hardness thresholds and market saturation sell-value curves across mineral tiers.',
    searchKeywords: 'no asteroids hardness gate hit power neutronium market glut mining calculator',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },

  // =========================================================================
  // 3. INDEXABLE LEGACY GAME HUBS & STANDALONE CALCULATORS (More Game Hubs)
  // =========================================================================
  {
    slug: 'queens-domain',
    kind: 'hub',
    homeSection: 'hubs',
    filterGroup: 'hub',
    typeBadge: 'Game Hub & Map',
    gameTitle: "Queen's Domain",
    shortTitle: "Queen's Domain",
    toolTitle: 'Weapon Evolution XP Calc, 31-Crystal Map & 26 Secret Codes',
    cardSubtitle: 'Weapon XP Calc · 31-Warp Map · 26 Codes',
    href: '/queens-domain/',
    cover: '/images/games/queens-domain/header.jpg',
    steamAppId: 3328870,
    platform: 'PC (Steam)',
    launchedAt: '2026-11-08',
    verifiedAt: '2026-12-16',
    verifiedDisplay: 'Dec 16, 2026',
    versionLabel: 'v1.01.08',
    summary:
      'Weapon evolution XP planner, 26 secret weapon codes, 31 Crystal Monument map, Pandora Blade, Trident Keys, and Book Puzzle guides.',
    searchKeywords:
      'queens domain weapon evolution xp calculator pandora blade trident keys book puzzle 26 secret codes silver skulls',
    indexable: true,
    hasIndexableHub: true,
    hasIndexableGuide: true,
  },
  {
    slug: 'horde-of-distraction',
    kind: 'hub',
    homeSection: 'hubs',
    filterGroup: 'hub',
    typeBadge: 'Game Hub & Sim',
    gameTitle: 'Horde of Distraction',
    shortTitle: 'Horde of Distraction',
    toolTitle: '19-Node Skill Tree Gold Simulator & Secret Cow Level Guide',
    cardSubtitle: '19-Node Skill Tree Sim · Cow Crown Guide',
    href: '/horde-of-distraction/',
    cover: '/images/games/horde-of-distraction/header.jpg',
    steamAppId: 3539850,
    platform: 'PC (Steam)',
    launchedAt: '2026-11-12',
    verifiedAt: '2026-12-15',
    verifiedDisplay: 'Dec 15, 2026',
    versionLabel: 'Patch 1.0.2',
    summary:
      'Simulate all 19 skill tree nodes up to the 1.71M Gold cap, plus Cow Crown secret level unlock steps and class builds.',
    searchKeywords: 'horde of distraction skill tree simulator secret cow level cow crown builds',
    indexable: true,
    hasIndexableHub: true,
    hasIndexableGuide: true,
  },
  {
    slug: 'dungeonbound',
    kind: 'hub',
    homeSection: 'hubs',
    filterGroup: 'hub',
    typeBadge: 'Game Hub & Sim',
    gameTitle: 'Dungeonbound',
    shortTitle: 'Dungeonbound',
    toolTitle: '100% + 75% Mega Forge Fusion Simulator, Builds & Tier List',
    cardSubtitle: 'Mega Forge Fusion Sim · Builds · Tier List',
    href: '/dungeonbound/',
    cover: '/images/games/dungeonbound/header.jpg',
    steamAppId: 3447770,
    platform: 'PC (Steam)',
    launchedAt: '2026-11-10',
    verifiedAt: '2026-12-16',
    verifiedDisplay: 'Dec 16, 2026',
    versionLabel: 'v1.0.22',
    summary:
      'Test Lead + Trail fusion stat retention, 4/6/8-piece set tag breakpoints, item rotation rules, and hero unlocks.',
    searchKeywords: 'dungeonbound mega forge fusion simulator tier list best builds rotate items characters',
    indexable: true,
    hasIndexableHub: true,
    hasIndexableGuide: true,
  },
  {
    slug: 'enshrouded',
    kind: 'hub',
    homeSection: 'hubs',
    filterGroup: 'hub',
    typeBadge: 'Game Hub & Map',
    gameTitle: 'Enshrouded',
    shortTitle: 'Enshrouded',
    toolTitle: 'Blast Furnace Crafting Calculator, Flame Lv.11 & Zone Map',
    cardSubtitle: 'Blast Furnace Calc · Flame Lv.11 · Map',
    href: '/enshrouded/',
    cover: '/images/games/enshrouded/header.jpg',
    steamAppId: 1203620,
    platform: 'PC (Steam)',
    launchedAt: '2026-11-05',
    verifiedAt: '2026-12-15',
    verifiedDisplay: 'Dec 15, 2026',
    versionLabel: 'v1.0.2.5',
    summary:
      'Multi-step crafting bill-of-materials planner, Flame Altar Lv.2–11 progression gates, farming routes, and interactive zone checklist.',
    searchKeywords: 'enshrouded blast furnace crafting calculator flame altar metal scraps best bow ghost glider gems',
    indexable: true,
    hasIndexableHub: true,
    hasIndexableGuide: true,
  },
  {
    slug: 'main-sequence',
    kind: 'hub',
    homeSection: 'hubs',
    filterGroup: 'hub',
    typeBadge: 'Game Hub & Map',
    gameTitle: 'Main Sequence',
    shortTitle: 'Main Sequence',
    toolTitle: '60Hz Ratio Calc, MW Planner & Holiday Event Checklist',
    cardSubtitle: 'Hotfix 0.1.0.118 · 60Hz Calc · Holiday Unlocks',
    href: '/main-sequence/',
    cover: '/images/games/main-sequence/header.jpg',
    steamAppId: 2487190,
    platform: 'PC (Steam)',
    launchedAt: '2026-11-06',
    verifiedAt: '2026-12-20',
    verifiedDisplay: 'Dec 20, 2026',
    versionLabel: 'Hotfix 0.1.0.118 · Holiday Event',
    summary:
      'Track Holiday Event unlocks (Snowglobe, Christmas Tree Module, Santa\'s Sleigh) on Hotfix 0.1.0.118, plus 3x Biosample ratios and 60Hz factory MW loads.',
    searchKeywords:
      'main sequence 0.1.0.118 0.1.0.117 hotfix holiday event snowglobe christmas tree module trading outpost santa sleigh station shield generator elevator extension biosample 3x 60hz factory ratio calculator power mw planner sector map',
    indexable: true,
    hasIndexableHub: true,
    hasIndexableGuide: true,
  },
  {
    slug: 'noble-fates',
    kind: 'hub',
    homeSection: 'hubs',
    filterGroup: 'calculator',
    typeBadge: 'Calculator',
    gameTitle: 'Noble Fates',
    shortTitle: 'Noble Fates',
    toolTitle: 'Kingdom Gear Ore Budget & Meal Comfort Calculator',
    cardSubtitle: 'Gear Ore Budget & Meal Comfort Calc',
    href: '/noble-fates/calculator/',
    cover: '/images/games/noble-fates/header.jpg',
    steamAppId: 1769420,
    platform: 'PC (Steam)',
    launchedAt: '2026-11-04',
    verifiedAt: '2026-12-08',
    verifiedDisplay: 'Dec 8, 2026',
    versionLabel: 'v1.0 Kingdom',
    summary:
      'Plan smelting ore totals, armor outfitting budgets, and meal comfort prestige yield for your colony.',
    searchKeywords: 'noble fates gear ore calculator meal comfort kingdom crafting planner',
    indexable: true,
    hasIndexableHub: false,
    hasIndexableGuide: false,
  },
  {
    slug: 'marvel-rivals',
    kind: 'hub',
    homeSection: 'none',
    filterGroup: 'calculator',
    typeBadge: 'Archived',
    gameTitle: 'Marvel Rivals',
    shortTitle: 'Marvel Rivals',
    toolTitle: 'Lattice Pack Optimizer & Luxury BattlePass Rebate Calculator',
    cardSubtitle: 'Archived (Top-Up Legacy)',
    href: '/marvel-rivals/calculator/',
    cover: '/images/games/marvel-rivals/header.jpg',
    steamAppId: 2767030,
    platform: 'PC (Steam)',
    launchedAt: '2026-11-03',
    verifiedAt: '2026-12-11',
    verifiedDisplay: 'Dec 11, 2026',
    versionLabel: 'Season 11.5',
    summary:
      'Find the lowest-cost Lattice pack combo for 1,600 Epic and 2,200 Legendary bundles including 990 Luxury Pass rebates.',
    searchKeywords: '',
    indexable: false,
    hasIndexableHub: false,
    hasIndexableGuide: false,
    isolationReason: 'noindex',
  },
  {
    slug: 'age-of-spirits',
    kind: 'hub',
    homeSection: 'none',
    filterGroup: 'hub',
    typeBadge: 'Archived',
    gameTitle: 'Age of Spirits',
    shortTitle: 'Age of Spirits',
    toolTitle: 'Hero Tier List, Redeem Codes Status & Spirit Credit Calculator',
    cardSubtitle: 'Archived (Mobile Top-Up Legacy)',
    href: '/age-of-spirits/',
    cover: '/images/games/age-of-spirits/header.jpg',
    steamAppId: 0,
    platform: 'Mobile / Cross-Platform',
    launchedAt: '2026-11-14',
    verifiedAt: '2026-12-17',
    verifiedDisplay: 'Dec 17, 2026',
    versionLabel: 'Dec 2026 International',
    summary:
      'Rally vs. Expedition hero tier list (Mira, Fenro, Bjora, Faela, Aros), verified redeem code status, and Spirit Credit math.',
    searchKeywords: '',
    indexable: false,
    hasIndexableHub: false,
    hasIndexableGuide: false,
    isolationReason: 'noindex',
  },
  {
    slug: 'hero-clash',
    kind: 'hub',
    homeSection: 'none',
    filterGroup: 'calculator',
    typeBadge: 'Archived',
    gameTitle: 'Hero Clash',
    shortTitle: 'Hero Clash',
    toolTitle: 'Red Diamonds Split-Pack Savings Calculator',
    cardSubtitle: 'Archived (Mobile Top-Up Legacy)',
    href: '/hero-clash/calculator/',
    cover: '/images/games/hero-clash/header.jpg',
    steamAppId: 0,
    platform: 'Mobile / Cross-Platform',
    launchedAt: '2026-11-02',
    verifiedAt: '2026-12-05',
    verifiedDisplay: 'Dec 5, 2026',
    versionLabel: 'International Server',
    summary:
      'Compare all 9 Red Diamond tiers and calculate 2x 9,999 split-pack savings for Monthly Cards and Growth Funds.',
    searchKeywords: '',
    indexable: false,
    hasIndexableHub: false,
    hasIndexableGuide: false,
    isolationReason: 'noindex',
  },

  // =========================================================================
  // 4. ISOLATED LEGACY ENTRIES (Preserved URLs & canonical/noindex; NEVER shown in /, /games/, /guides/, search)
  // =========================================================================
  {
    slug: 'warota',
    kind: 'hub',
    homeSection: 'none',
    filterGroup: 'hub',
    typeBadge: 'External Canonical',
    gameTitle: 'WAROTA',
    shortTitle: 'WAROTA',
    toolTitle: '26 Hats & Turret Planner',
    cardSubtitle: 'Archived (warota.wiki)',
    href: '/warota/',
    cover: '/images/games/warota/header.jpg',
    steamAppId: 0,
    platform: 'PC (Steam)',
    launchedAt: '2026-10-20',
    verifiedAt: '2026-11-25',
    verifiedDisplay: 'Nov 25, 2026',
    versionLabel: 'Archived',
    summary: 'Canonicalized to standalone domain warota.wiki.',
    searchKeywords: '',
    indexable: false,
    hasIndexableHub: false,
    hasIndexableGuide: false,
    isolationReason: 'external-canonical',
    externalCanonical: (p) =>
      p.includes('/calculator') ? 'https://warota.wiki/calculator' : 'https://warota.wiki/',
  },
  {
    slug: 'we-march-as-one',
    kind: 'hub',
    homeSection: 'none',
    filterGroup: 'hub',
    typeBadge: 'External Canonical',
    gameTitle: 'We March As One',
    shortTitle: 'We March As One',
    toolTitle: '8-Shape Counter Simulator',
    cardSubtitle: 'Archived (wemarchasone.wiki)',
    href: '/we-march-as-one/',
    cover: '/images/games/we-march-as-one/header.jpg',
    steamAppId: 0,
    platform: 'PC (Steam)',
    launchedAt: '2026-10-20',
    verifiedAt: '2026-11-25',
    verifiedDisplay: 'Nov 25, 2026',
    versionLabel: 'Archived',
    summary: 'Canonicalized to standalone domain wemarchasone.wiki.',
    searchKeywords: '',
    indexable: false,
    hasIndexableHub: false,
    hasIndexableGuide: false,
    isolationReason: 'external-canonical',
    externalCanonical: () => 'https://wemarchasone.wiki/',
  },
  {
    slug: 'below-the-stone',
    kind: 'hub',
    homeSection: 'none',
    filterGroup: 'hub',
    typeBadge: 'Archived',
    gameTitle: 'Below the Stone',
    shortTitle: 'Below the Stone',
    toolTitle: 'Delver Ore & Coal Planner',
    cardSubtitle: 'Archived (noindex)',
    href: '/below-the-stone/',
    cover: '/images/games/below-the-stone/header.jpg',
    steamAppId: 1170230,
    platform: 'PC (Steam)',
    launchedAt: '2026-10-18',
    verifiedAt: '2026-11-20',
    verifiedDisplay: 'Nov 20, 2026',
    versionLabel: 'Archived',
    summary: 'Legacy noindex hub.',
    searchKeywords: '',
    indexable: false,
    hasIndexableHub: false,
    hasIndexableGuide: false,
    isolationReason: 'noindex',
  },
  {
    slug: 'gta-6',
    kind: 'hub',
    homeSection: 'none',
    filterGroup: 'hub',
    typeBadge: 'Archived',
    gameTitle: 'Grand Theft Auto VI',
    shortTitle: 'GTA 6',
    toolTitle: 'Payout & Console Gift Card Planner',
    cardSubtitle: 'Archived (noindex)',
    href: '/gta-6/',
    cover: '/images/games/gta-6/header.jpg',
    steamAppId: 0,
    platform: 'Console',
    launchedAt: '2026-10-18',
    verifiedAt: '2026-11-20',
    verifiedDisplay: 'Nov 20, 2026',
    versionLabel: 'Archived',
    summary: 'Legacy noindex console estimator.',
    searchKeywords: '',
    indexable: false,
    hasIndexableHub: false,
    hasIndexableGuide: false,
    isolationReason: 'noindex',
  },
];

export const TOOLS_REGISTRY: ToolRegistryEntry[] = RAW_TOOLS_REGISTRY.map((entry) => ({
  ...entry,
  cover: versionedPublicAsset(entry.cover),
}));

const REGISTRY_BY_SLUG = new Map<string, ToolRegistryEntry>(
  TOOLS_REGISTRY.map((entry) => [entry.slug, entry]),
);

export function getRegistryEntry(slug: string): ToolRegistryEntry | undefined {
  return REGISTRY_BY_SLUG.get(slug);
}

/** Single-source SEO directive resolver for SiteLayout (<meta name="robots"> & <link rel="canonical">) */
export function resolveEntrySeoDirectives(
  pathname: string,
  explicitNoindex = false,
  siteUrl = 'https://dropcodex.com',
): { effectiveNoindex: boolean; canonical: string } {
  const currentSlug = pathname.split('/').filter(Boolean)[0] || '';
  const entry = REGISTRY_BY_SLUG.get(currentSlug);

  const canonical = entry?.externalCanonical
    ? entry.externalCanonical(pathname)
    : new URL(pathname, siteUrl).href;

  const isArchivedNoindex = Boolean(
    entry && (entry.isolationReason === 'noindex' || (!entry.indexable && !entry.externalCanonical)),
  );
  const isCalcOnlyNonCalc = Boolean(
    entry && entry.indexable && entry.kind === 'hub' && !entry.hasIndexableHub && !pathname.includes('/calculator'),
  );

  return {
    effectiveNoindex: explicitNoindex || isArchivedNoindex || isCalcOnlyNonCalc,
    canonical,
  };
}

export function requireToolEntry(slug: string): ToolRegistryEntry {
  const entry = REGISTRY_BY_SLUG.get(slug);
  if (!entry) {
    throw new Error(`[tools.registry] Unknown tool slug "${slug}". Register it in src/data/tools.registry.ts first.`);
  }
  return entry;
}

/** Automatic 30-day NEW badge calculation (build-time + client-comparable ISO date) */
export function isWithinNewWindow(launchedAt: string, now: Date = new Date()): boolean {
  const launchedMs = Date.parse(`${launchedAt}T00:00:00Z`);
  if (Number.isNaN(launchedMs)) return false;
  const diffDays = (now.getTime() - launchedMs) / (1000 * 60 * 60 * 24);
  return diffDays >= -2 && diffDays <= 30;
}

/** All indexable entries for /games/ directory (excludes warota, we-march-as-one, below-the-stone, gta-6) */
export function getIndexableRegistryEntries(): ToolRegistryEntry[] {
  return TOOLS_REGISTRY.filter((e) => e.indexable);
}

/** Homepage top 4-column Game Tools cover grid */
export function getHomeGameTools(): ToolRegistryEntry[] {
  return TOOLS_REGISTRY.filter((e) => e.indexable && e.homeSection === 'tools');
}

/** Homepage bottom compact More Game Hubs (strictly indexable legacy hubs/calculators, zero overlap with Home Game Tools) */
export function getHomeMoreHubs(): ToolRegistryEntry[] {
  return TOOLS_REGISTRY.filter((e) => e.indexable && e.homeSection === 'hubs');
}

/** Bottom "More PC Game Tools" cross-links on standalone ToolLayout pages */
export function getRelatedPcTools(currentSlug: string, limit = 4): ToolRegistryEntry[] {
  const candidates = TOOLS_REGISTRY.filter(
    (e) => e.indexable && e.slug !== currentSlug && e.platform === 'PC (Steam)',
  );
  // Prioritize standalone single-page tools first, then PC calculators/hubs
  candidates.sort((a, b) => {
    const aScore = a.kind === 'tool' ? 2 : a.homeSection === 'tools' ? 1 : 0;
    const bScore = b.kind === 'tool' ? 2 : b.homeSection === 'tools' ? 1 : 0;
    return bScore - aScore;
  });
  return candidates.slice(0, limit);
}

/** Indexable topic walkthrough guides (strictly filtered by tools.registry.ts) */
export interface EnrichedTopicGuide {
  topic: TopicGuide;
  entry: ToolRegistryEntry;
  href: string;
}

export function getIndexableTopicGuides(): EnrichedTopicGuide[] {
  const out: EnrichedTopicGuide[] = [];
  for (const tg of allTopicGuides) {
    const entry = REGISTRY_BY_SLUG.get(tg.gameSlug);
    if (!entry || !entry.indexable || !entry.hasIndexableGuide) continue;
    out.push({
      topic: tg,
      entry,
      href: `/${tg.gameSlug}/guides/${tg.topicSlug}/`,
    });
  }
  return out;
}

/** Homepage Popular Guides (max 6, preserving Queen's Domain high-traffic entries + cross-game variety) */
export function getPopularGuides(limit = 6): EnrichedTopicGuide[] {
  const all = getIndexableTopicGuides();
  const priorityPaths = [
    '/queens-domain/guides/pandora-blade/',
    '/queens-domain/guides/trident-keys/',
    '/queens-domain/guides/book-puzzle/',
    '/horde-of-distraction/guides/secret-cow-level-and-best-builds/',
    '/dungeonbound/guides/tier-list/',
    '/enshrouded/guides/water-amber-salt-linen-straw/',
  ];
  const picked: EnrichedTopicGuide[] = [];
  const seen = new Set<string>();
  for (const p of priorityPaths) {
    const hit = all.find((g) => g.href === p);
    if (hit && !seen.has(hit.href)) {
      picked.push(hit);
      seen.add(hit.href);
    }
    if (picked.length >= limit) return picked;
  }
  for (const g of all) {
    if (!seen.has(g.href)) {
      picked.push(g);
      seen.add(g.href);
    }
    if (picked.length >= limit) break;
  }
  return picked;
}

/** Indexable long-form strategy guides (/guides/ — strictly excludes warota, we-march-as-one, below-the-stone, gta-6, and calc-only noindex /guide/ pages) */
export interface EnrichedStrategyGuide {
  guide: GameGuide;
  entry: ToolRegistryEntry;
  game: GameModule;
  href: string;
}

export function getIndexableStrategyGuides(): EnrichedStrategyGuide[] {
  const out: EnrichedStrategyGuide[] = [];
  for (const guide of allGameGuides) {
    const entry = REGISTRY_BY_SLUG.get(guide.gameSlug);
    if (!entry || !entry.indexable || !entry.hasIndexableGuide) continue;
    const game = gamesRegistry.find((g) => g.slug === guide.gameSlug);
    if (!game) continue;
    out.push({
      guide,
      entry,
      game,
      href: `/${entry.slug}/guide/`,
    });
  }
  return out;
}

/** Single-source total count of all indexable guides on /guides/ (walkthroughs + deep-dive strategy guides) */
export function getTotalIndexableGuidesCount(): number {
  return getIndexableTopicGuides().length + getIndexableStrategyGuides().length;
}

/** Unified Search Index builder — strictly generated from tools.registry.ts + indexable sub-assets */
export interface SearchIndexItem {
  gameSlug: string;
  label: string;
  sub: string;
  badge: string;
  href: string;
  keywords?: string;
}

export function buildSearchIndex(): SearchIndexItem[] {
  const items: SearchIndexItem[] = [];
  const indexable = getIndexableRegistryEntries();

  // 1. Primary registry tools & game entries (zero handwritten duplicates)
  for (const entry of indexable) {
    items.push({
      gameSlug: entry.slug,
      label: `${entry.shortTitle} — ${entry.toolTitle}`,
      sub: `${entry.gameTitle} · ${entry.cardSubtitle}`,
      badge: isWithinNewWindow(entry.launchedAt) ? 'NEW TOOL' : entry.typeBadge.toUpperCase(),
      href: entry.href,
      keywords: entry.searchKeywords,
    });
  }

  // 2. Indexable topic walkthrough guides
  for (const { topic, entry, href } of getIndexableTopicGuides()) {
    items.push({
      gameSlug: entry.slug,
      label: topic.h1,
      sub: `${entry.gameTitle} · Walkthrough Guide`,
      badge: 'GUIDE',
      href,
      keywords: topic.targetQuery,
    });
  }

  // 3. Sub-tools, maps, items & quick codes ONLY for indexable legacy entries (never linking to noindex or .wiki)
  for (const entry of indexable) {
    if (!entry.hasIndexableHub) continue;
    const g = gamesRegistry.find((x) => x.slug === entry.slug);
    if (!g) continue;

    items.push({
      gameSlug: g.slug,
      label: `${g.title} — ${g.seo?.calcCardTitle ?? 'Interactive Calculator'}`,
      sub: g.genre,
      badge: 'CALCULATOR',
      href: `/${g.slug}/calculator/`,
    });

    if (entry.hasIndexableGuide) {
      items.push({
        gameSlug: g.slug,
        label: `${g.title} — Strategy & Mechanics Guide`,
        sub: `${g.statusBadge} · Progression & Formulas`,
        badge: 'GUIDE',
        href: `/${g.slug}/guide/`,
      });
    }

    if (g.hasRealMap !== false) {
      items.push({
        gameSlug: g.slug,
        label: `${g.title} — Interactive Zone & Landmark Map`,
        sub: `${g.mapPins.length} landmarks`,
        badge: 'MAP',
        href: `/${g.slug}/map/`,
      });
      for (const p of g.mapPins) {
        items.push({
          gameSlug: g.slug,
          label: p.title,
          sub: `${g.title} Map · (${p.xPercent}, ${p.yPercent})`,
          badge: p.category.toUpperCase(),
          href: `/${g.slug}/map/`,
        });
      }
    }

    for (const it of g.items) {
      items.push({
        gameSlug: g.slug,
        label: it.name,
        sub: `${g.title} · ${it.biomeOrSource}`,
        badge: it.rarity.toUpperCase(),
        href: it.recipe ? `/${g.slug}/calculator/?item=${it.id}` : `/${g.slug}/`,
      });
    }

    for (const qc of g.quickCodes ?? []) {
      items.push({
        gameSlug: g.slug,
        label: `${qc.target} → ${qc.codeOrCombo}`,
        sub: `${g.title} · ${qc.regionOrUnlock}`,
        badge: qc.type.toUpperCase(),
        href: `/${g.slug}/`,
      });
    }
  }

  return items;
}
