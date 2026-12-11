import type { TopicGuide } from './types';

export const enshroudedTopics: TopicGuide[] = [
  {
    gameSlug: 'enshrouded',
    topicSlug: 'water-amber-salt-linen-straw',
    targetQuery: 'enshrouded how to get water',
    evidenceSource: "US Google Autocomplete Top-5 ('enshrouded how to get water / amber / salt / linen / straw')",
    title: 'Enshrouded 1.0 Resource Guide — How to Get Water, Amber, Salt, Linen & Straw Fast',
    h1: 'Enshrouded 1.0 Farming Locations: Water, Amber, Salt, Linen & Straw Cheat Sheet',
    metaDescription:
      'Exact Enshrouded v1.0.2.4 farming coordinates and crafting ratios: infinite base Water Wells, Revelwood Shroud Amber veins, Egerton Salt Mines (50 Salt per 10 Leather), 2:1 Flax-to-Linen, and Bounty Farm Straw.',
    updatedDate: '2026-12-11',
    verifiedAgainst: 'v1.0.2.4 (Patch #2 · Build 1321983) Crafting & Biome Node Tables',
    quickAnswerTitle: '30-Second Resource Locations — Water, Amber, Salt, Linen & Straw',
    quickAnswerSummary:
      'In Enshrouded 1.0, early-to-midgame progression stalls on five bottleneck materials: draw infinite Water at base Carpenter Wells (or Longkeep’s starter well); mine Amber inside Revelwood Shroud cliff seams (requires Flame Lv.3); excavate Salt in bulk at Southeastern Springlands / Egerton Salt Mines (50 Salt needed per 10 Leather batch); spin Linen at 2 Flax → 1 Linen on the Hunter’s Hand Spindle / Spinning Wheel; and harvest Straw from wild Wheat fields at Bounty Farm in Nomad Highlands.',
    quickAnswerBullets: [
      'Water (Infinite Supply): Loot starter ruins wells (Longkeep) immediately, then build a Masonry / Improved Water Well via the Carpenter inside your base for limitless Seedbed & cooking charges.',
      'Amber (Flame Altar Lv.4 Gate): Requires Flame Level 3 to enter Revelwood Shroud canyons; mine brownish-orange crystalline veins along Shroud cliff walls below Revelwood Ancient Spire.',
      'Salt (50 Salt per 10 Leather): Farm the massive white-grey seams inside Egerton Salt Mines (Springlands) or Fort Kelvin caves—10 Leather consumes 30 Salt on Drying Racks + 20 Salt in the Tanning Station.',
      'Linen & Straw: Pick blue-flowered Flax across Revelwood clearings (2 Flax → 1 Linen at Hand Spindle / Spinning Wheel); harvest golden Wheat at Bounty Farm south of Nomad Highlands Spire for Straw + Seedbed replanting.',
    ],
    cheatSheetHeading: 'Enshrouded v1.0.2.4 Bottleneck Materials — Best Node, Tool & Exact Ratio',
    cheatSheetColumns: ['Resource', 'Best Farming Landmark & Biome', 'Crafting Station Ratio & Upgrade Gate'],
    cheatSheetRows: [
      {
        item: 'Water',
        locationOrCombo: 'Longkeep Central Well → Base Carpenter Water Well',
        effectOrRequirement: 'Refills automatically over time; craft Improved Well (Linen + Stone + Wooden Bucket + Bronze Bars) for rapid Seedling/food loops.',
      },
      {
        item: 'Amber',
        locationOrCombo: 'Revelwood Shroud Canyons (North/West of Revelwood Spire)',
        effectOrRequirement: 'Req. Flame Altar Lv.3 + Pickaxe; mandatory for Flame Altar Lv.4 upgrade and mid-tier magic/armor recipes.',
      },
      {
        item: 'Salt',
        locationOrCombo: 'Egerton Salt Mines (Springlands) & Fort Kelvin Caves',
        effectOrRequirement: '3 Salt + 1 Fur → 1 Dried Fur; then 10 Dried Fur + 20 Salt + 2 Ammonia Gland → 10 Leather (50 total Salt per 10 Leather!).',
      },
      {
        item: 'Linen',
        locationOrCombo: 'Blue-Flowered Wild Flax (Revelwood Forest Meadows)',
        effectOrRequirement: '2 Flax → 1 Linen (15s on Hand Spindle / Spinning Wheel); 2 Linen → 1 Fabric on Hunter Loom for Padding & Large Backpacks.',
      },
      {
        item: 'Straw',
        locationOrCombo: 'Bounty Farm Wheat Fields (South of Nomad Highlands Spire)',
        effectOrRequirement: 'Harvesting mature Wheat yields Straw + Wheat Grains; replant grains in Farm Soil Seedbeds with Water + Fossilized Bone Dust.',
      },
    ],
    sections: [
      {
        id: 'infinite-water-and-salt-leather-math',
        heading: '1. Infinite Base Water Wells & Why You Need 500+ Salt Early',
        paragraphs: [
          'Do not waste inventory slots scavenging single water flasks across ruins once you rescue the Carpenter. Drop a fast-travel Flame Altar or return to Longkeep’s central stone well early on, then build one or two Water Wells right beside your Farmer Seedbeds. Because Patch #2 raised food/consumable stack caps to 100, chaining two base wells lets you mass-produce seedlings and stamina soups in a single cycle.',
          'For Salt, new players severely underestimate endgame demand. Check our Enshrouded Crafting Calculator: producing just one batch of 10 Leather requires 10 Dried Fur (30 Salt) plus 20 more Salt inside the Tanning Station—50 Salt per 10 Leather! Place a temporary Flame Altar outside the Shroud boundary above Egerton Salt Mines in Springlands to mine 400–600 Salt in ten minutes.',
        ],
      },
      {
        id: 'amber-revelwood-shroud-locations',
        heading: '2. Finding Amber Without Getting Lost in Deadly Revelwood Shroud',
        paragraphs: [
          'Amber never spawns on sunlit Revelwood hilltops—it generates strictly inside Shroud-Blanketed ravines, craters, and cave walls, which stay locked behind Deadly Red Shroud until you upgrade your Flame Altar to Level 3. Once at Flame Lv.3, glide down from the Revelwood Ancient Spire into the northern/western Shroud trenches and scan dark mud-rock walls for warm, rusty-orange glossy seams.',
        ],
      },
      {
        id: 'flax-linen-and-bounty-farm-straw-loop',
        heading: '3. Automating 2:1 Flax-to-Linen & Nomad Highlands Straw Farming',
        paragraphs: [
          'Never keep scavenging wild Flax or Wheat by hand after your first harvest! One 5-minute run through Revelwood meadows gives enough Flax to spin starter Linen (2 Flax → 1 Linen) AND seed an entire irrigated Seedbed plot at base. Apply the exact same rule to Straw: glide south-southeast from Nomad Highlands Ancient Spire to Bounty Farm, harvest every standing Wheat stalk for instant Straw + Wheat Grains, and multiply those grains infinitely at home.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why is the Revelwood Amber area covered in Deadly Red Shroud?',
        answer:
          'Revelwood Shroud trenches require Flame Altar Level 3. Upgrade your base Flame Altar to Level 3 first so the lethal red mist clears into standard survivable blue Shroud.',
      },
      {
        question: 'How much Flax does 1 Linen cost in Enshrouded?',
        answer:
          'On the Hand Spindle or Spinning Wheel, crafting 1 Linen requires 2 Flax (15 seconds per unit), and weaving 1 Fabric at the Loom requires 2 Linen (4 raw Flax total).',
      },
      {
        question: 'Where do you get Straw before building your own Wheat farm?',
        answer:
          'Glide south/southeast from the Nomad Highlands Ancient Spire to Bounty Farm and harvest the pre-grown golden Wheat fields to gather both Straw and Wheat Grains for base Seedbeds.',
      },
    ],
  },
  {
    gameSlug: 'enshrouded',
    topicSlug: 'skill-points-and-hollow-halls',
    targetQuery: 'enshrouded how to get skill points',
    evidenceSource: "US Google Autocomplete ('enshrouded how to get skill points', '1.0 skill tree', 'how to get to hollow halls')",
    title: 'Enshrouded 1.0 Skill Points Cap (212 Max) & How to Unlock All Hollow Halls',
    h1: 'Enshrouded 1.0 Max Skill Points (212 Cap), Shroud Roots & Hollow Halls Unlock Guide',
    metaDescription:
      'How to reach the 212 max skill points cap in Enshrouded 1.0 (Level 50 = 98 pts + 114 from Shroud Roots & Elixir Wells), cheap skill tree respec rules, and unlocking every biome Hollow Halls dungeon.',
    updatedDate: '2026-12-11',
    verifiedAgainst: 'v1.0.2.4 (Patch #2) · Level 50 Cap (212 Skill Points) & Hollow Halls Progression',
    quickAnswerTitle: '30-Second Answer — 1.0 Max Skill Points (212) & Hollow Halls Entry Keys',
    quickAnswerSummary:
      'In Enshrouded Version 1.0, the maximum character level is Level 50 and the hard cap is 212 total Skill Points: 98 points come from leveling (2 points per level from Lv.2 to Lv.50) and 114 points come from chopping down open-world Shroud Roots and Elixir Wells across all biomes up to Cinder’s Cradle. Meanwhile, Hollow Halls are massive undead dungeon trials unlocked progressively via the Alchemist and Collector (Athanor) survivor questline using biome-specific Bone Keys.',
    quickAnswerBullets: [
      '212 Max Skill Points Breakdown: Level 50 grants 98 Skill Points (+2 per level), while clearing every Shroud Root & Elixir Well across Embervale through Cinder’s Cradle awards the remaining 114 points.',
      'Instant Skill Tree Respec: Interact with any base Flame Altar and spend a tiny Rune fee to refund and re-allocate all 212 points whenever swapping between Battlemage, Ranger, or Tank builds.',
      'How to Unlock Hollow Halls: Rescue the Alchemist (Balthazar) to start the Springlands Hollow Halls rumor and rescue the Collector (Athanor); craft each biome’s Bone Key at the Collector to breach Revelwood, Nomad Highlands, Kindlewastes, and Albaneve Summits Hollow Halls.',
    ],
    cheatSheetHeading: 'Enshrouded 1.0 Skill Point Sources & Biome Hollow Halls Progression Matrix',
    cheatSheetColumns: ['Progression Pillar', 'Biome / Level Tier', 'Exact Unlock Requirement & Key Reward'],
    cheatSheetRows: [
      {
        item: 'Character Leveling (Lv.2 → Lv.50)',
        locationOrCombo: 'Combat, Mining & Exploration XP',
        effectOrRequirement: 'Awards +2 Skill Points per level up to Level 50 = 98 guaranteed Skill Points.',
      },
      {
        item: 'Shroud Roots & Elixir Wells',
        locationOrCombo: 'Springlands → Veilwater → Cinder’s Cradle',
        effectOrRequirement: 'Chopping each glowing red Shroud Root heart grants +1 Skill Point (first clear per character) = 114 world points (212 total).',
      },
      {
        item: 'Springlands Hollow Halls (Tier 1)',
        locationOrCombo: 'Alchemist Quest → Bone Key Crafting',
        effectOrRequirement: 'Unlocks the Collector (Athanor) survivor, Ectoplasm press recipes, and undead-bane bone gear.',
      },
      {
        item: 'Revelwood → Kindlewastes Hollow Halls',
        locationOrCombo: 'Craft Biome-Tier Bone Key via Collector',
        effectOrRequirement: 'Sequential dungeon chain; bring blunt/radiant weapons, extra stamina food (stacks to 100 in Patch #2), and repair anvils.',
      },
      {
        item: 'Albaneve Summits Hollow Halls (Endgame)',
        locationOrCombo: 'High-Altitude Frost Tier · Patch #2 Buffed',
        effectOrRequirement: 'Drops high-tier Crypt blocks, legendary weapons, and the Gem of Necromancy (added/verified in Patch v1.0.2.0+).',
      },
    ],
    sections: [
      {
        id: 'fastest-way-to-farm-212-skill-points',
        heading: '1. Fastest Way to Farm Skill Points Before Hitting Level 50',
        paragraphs: [
          'Because more than half of your 212 total Skill Points (114 out of 212) come directly from Shroud Roots rather than slow XP bars, gliding from Ancient Spire to Ancient Spire to snipe Shroud Roots is the fastest power spike in Enshrouded 1.0. Every Elixir Well houses at least one Shroud Root guarded by a Fell boss (such as Fell Thunderbrute or Fell Sicklescythe), while smaller surface Shroud caves hold unguarded 60-second roots.',
          'Co-op server note: if a friend chopped a Shroud Root while you were offline, simply revisit that root once it respawns—every character tracks first-time Shroud Root skill points individually.',
        ],
      },
      {
        id: 'how-to-get-to-hollow-halls-step-by-step',
        heading: '2. How to Unlock & Survive the Hollow Halls Dungeon Chain',
        paragraphs: [
          'If you walk up to a sealed Hollow Halls entrance in Revelwood or Nomad Highlands and find the barrier locked, check your Alchemist and Collector quests. Speak to Alchemist Balthazar first to trigger the initial Springlands Hollow Halls expedition and awaken the Collector (Athanor). Once Athanor is placed in your base, each completed Hollow Halls unlocks the crafting recipe for the next biome’s Bone Key.',
          'Prep tip before entering solo: Hollow Halls are marathon 30-to-60 minute gauntlets swarming with skeletons vulnerable to blunt and radiant/fire damage. Carry 2 backup melee weapons (or repair kits between barrier checkpoints), Ghost Glider traversal for spike-trap halls, and 100-stack stamina/health food.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the maximum number of skill points in Enshrouded 1.0?',
        answer:
          '212 Skill Points total on a single character: 98 points from reaching the Level 50 cap plus 114 points from clearing every unique Shroud Root and Elixir Well across the map.',
      },
      {
        question: 'Can you reset your 1.0 Skill Tree in Enshrouded?',
        answer:
          'Yes—open any Flame Altar at your base and click Reset Skill Points for a small Rune cost to respec your entire 212-point allocation at any time.',
      },
      {
        question: 'Why is a Hollow Halls door locked when I walk up to it?',
        answer:
          'Each biome’s Hollow Halls requires its specific Bone Key crafted through the Alchemist / Collector (Athanor) quest chain after clearing the previous biome’s Hollow Halls.',
      },
    ],
  },
];
