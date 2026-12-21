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
      {
        item: 'Rune Farming (Side Bonus in Wells & Halls)',
        locationOrCombo: 'Salvage High-Tier Chest Drops & Boss Loot',
        effectOrRequirement: 'Clearing Elixir Wells and Hollow Halls coffins yields surplus Epic/Legendary weapons—salvage duplicates for fast Runes to fund upgrades and Flame Altar respecs.',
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
  {
    gameSlug: 'enshrouded',
    topicSlug: 'how-to-get-gems-and-fish-scales',
    targetQuery: 'enshrouded how to get gems',
    evidenceSource: "US Google Autocomplete ('enshrouded how to get gems', 'best gems', 'how to get fish scales')",
    title: 'Enshrouded 1.0 Gems, Lv.50 Gem Forge & Fish Scales Farming Guide',
    h1: 'How to Get Gems, Use Lv.50 Gem Forges & Farm Fish Scales in Enshrouded 1.0',
    metaDescription:
      'Complete Enshrouded v1.0.2.4 weapon Gems & Fish Scales guide: unlocking Gem Forges, Veilwater Night Sanctum Lv.50 Gem Forge, best gems (Gem of Necromancy), and crafting Fish Scales via Captain Melville Fontane.',
    updatedDate: '2026-12-11',
    verifiedAgainst: 'v1.0.2.4 (Patch #2) · Gem Forge Magic Chest QoL, Gem of Necromancy & Fisher NPC',
    quickAnswerTitle: '30-Second Answer — Weapon Gems, Lv.50 Gem Forge & Fish Scales',
    quickAnswerSummary:
      'In Enshrouded 1.0, Weapon Gems drop from elite Fell/Hollow/Vukah enemies and fishing after starting the Alchemist’s "Finding and Using a Gem Forge" quest; slot and upgrade them with biome Archaic Essence up to the max Lv.50 Gem Forge inside the Veilwater Basin Night Sanctum (northeast of Veilwater Spire past Lacemaker Pond, opened at night with a Flame Spark). For Fish Scales, rescue the Fisher survivor (Captain Melville Fontane), catch fish like Specklefin, and craft Fish Scales at the Fisher station using fish + Gold Coins.',
    quickAnswerBullets: [
      'How to Get & Slot Weapon Gems: Farm elite mobs, bosses, Hollow Halls (Albaneve drops Gem of Necromancy!), and fishing catches; socket them into slotted weapons (Legendary weapons roll a 100% guaranteed Gem Slot) at any world Gem Forge using Archaic Essence.',
      'Max Lv.50 Gem Forge Location (Veilwater Basin): Glide northeast of Veilwater Ancient Spire past Lacemaker Pond into the northern Shroud Night Sanctum—bring a Flame Spark at night to unseal the Lv.45–50 Gem Forge (reads Archaic Essence straight from base Magic Chests since Patch #2!).',
      'How to Get Fish Scales Fast: Awaken the Fisher NPC (Captain Melville Fontane), craft a Fishing Rod + Bait, catch common fish (such as Specklefin), and convert fish + Gold Coins into bulk Fish Scales at Fontane’s crafting menu.',
    ],
    cheatSheetHeading: 'Enshrouded 1.0 Gem Forges, Top Weapon Gems & Fish Scale Crafting Cheat Sheet',
    cheatSheetColumns: ['System / Item', 'Exact Location or NPC Source', 'Upgrade Cap, Fuel & Patch #2 Rule'],
    cheatSheetRows: [
      {
        item: 'Starter Gem Forge Unlock',
        locationOrCombo: 'Alchemist Quest: "Finding and Using a Gem Forge"',
        effectOrRequirement: 'Introduces weapon Gem socketing & Archaic Essence salvaging/upgrading in Springlands.',
      },
      {
        item: 'Max Lv.50 Gem Forge (Veilwater)',
        locationOrCombo: 'Northern Veilwater Night Sanctum (NE of Spire / Lacemaker Pond)',
        effectOrRequirement: 'Enter at night with 1 Flame Spark; upgrades gems to Lv.45–50 using Archaic Essence VI (reads base Magic Chests in v1.0.2.0+!).',
      },
      {
        item: 'Gem of Necromancy & Best Gems',
        locationOrCombo: 'Albaneve Summits Hollow Halls & Endgame Elites',
        effectOrRequirement: 'Summon/proc weapon modifiers; always slot into Legendary weapons (100% guaranteed Gem Slot).',
      },
      {
        item: 'Fisher Survivor (Melville Fontane)',
        locationOrCombo: 'Wake of the Water / 1.0 Survivor Rescue Quest',
        effectOrRequirement: 'Unlocks Fishing Rods, specialized baits, Filleting/Fish Scale conversion, and aquatic combat consumables.',
      },
      {
        item: 'Fish Scales (Crafting Material)',
        locationOrCombo: 'Fisher NPC Station (Caught Fish like Specklefin + Gold Coins)',
        effectOrRequirement: 'Required for 1.0 mid-to-endgame wands, shields, armor sets, and high-tier angler bait loops.',
      },
    ],
    sections: [
      {
        id: 'how-to-get-gems-and-lv50-veilwater-forge',
        heading: '1. How to Farm Weapon Gems & Reach the Max Lv.50 Gem Forge',
        paragraphs: [
          'Weapon Gems act as active combat enchantments—adding bleed bursts, elemental shockwaves, life-leech procs, or undead summons (like the Gem of Necromancy verified in Albaneve Hollow Halls since Patch #2). Once you trigger Alchemist Balthazar’s starter Gem Forge quest in Springlands, elite Fell commanders, Vukah chiefs, Scavenger bosses, and Hollow Halls chests begin populating your gem pouch.',
          'Each biome’s Gem Forge enforces a level ceiling tied to regional Archaic Essence tiers. To max your endgame weapons at Level 50, travel to Veilwater Basin, glide northeast from the Veilwater Spire past Lacemaker Pond into the northern Shroud, and enter the Night Sanctum after nightfall carrying a Flame Spark. Huge Patch #2 QoL bonus: Gem Forges now pull Archaic Essence directly from your base Magic Chests, so you no longer lose materials carrying stacks through lethal Shroud.',
        ],
      },
      {
        id: 'best-gems-to-upgrade-first',
        heading: '2. Best Gems to Prioritize in Enshrouded 1.0',
        paragraphs: [
          'Because high-tier Archaic Essence VI takes time to farm, never waste max upgrades on purple/blue weapons that might lack slots or get replaced in two levels. Save your Lv.45–50 upgrades strictly for Lv.45–55 Legendary weapons (which always roll a Gem Slot):',
        ],
        bullets: [
          'Battlemage / Wand Users: Prioritize elemental detonation, multishot-synergy, or summoning gems (such as Gem of Necromancy from Albaneve Hollow Halls) to draw aggro off you while kiting.',
          'Melee / Tank Builds: Slot crit-bleed, stun/stagger, or sustain-oriented gems that trigger repeatedly during fast sword or daggers combos.',
          'Ranged Bow Snipers: Focus on burst/critical execution gems that amplify opening headshot multipliers.',
        ],
      },
      {
        id: 'how-to-get-fish-scales-fast',
        heading: '3. How to Get Fish Scales Without Endless RNG Grinding',
        paragraphs: [
          'Players stuck searching riverbanks for raw "Fish Scale" ground pickups are looking in the wrong place—Fish Scales are processed through the 1.0 fishing artisan loop. Rescue Captain Melville Fontane (the Fisher survivor) and place him at your base first.',
          'Craft a Fishing Rod and starter bait, head to calm water pools across Springlands, Revelwood, or Veilwater Basin to reel in common catches like Specklefin, and then open Captain Melville Fontane’s crafting window. There, you convert caught fish plus Gold Coins directly into reliable batches of Fish Scales for wands, shields, and upgraded tackle.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where is the Level 50 Gem Forge in Enshrouded 1.0?',
        answer:
          'Inside the Night Sanctum in northern Veilwater Basin (northeast of Veilwater Ancient Spire past Lacemaker Pond). Travel there at night carrying a Flame Spark to unseal the door.',
      },
      {
        question: 'Do I have to carry Archaic Essence in my backpack to use a world Gem Forge?',
        answer:
          'Not anymore! Since Patch #2 (v1.0.2.0+), world Gem Forges automatically read Archaic Essence stored inside Magic Chests at your Flame Altar bases.',
      },
      {
        question: 'How do you craft Fish Scales in Enshrouded?',
        answer:
          'Rescue the Fisher NPC (Captain Melville Fontane), catch fish such as Specklefin using a Fishing Rod, and craft Fish Scales at Fontane’s station using caught fish and Gold Coins.',
      },
    ],
  },
  {
    gameSlug: 'enshrouded',
    topicSlug: 'best-class-wands-glider-base-locations',
    targetQuery: 'enshrouded best class',
    evidenceSource: "US Google Autocomplete ('enshrouded best class / best wands / best glider / best base locations 2026')",
    title: 'Enshrouded 1.0 Meta Guide — Best Class, Best Wands, Ghost Glider & Base Locations',
    h1: 'Enshrouded 1.0 Best Class Builds, Top Wands, Ghost Glider Recipe & Best Base Locations',
    metaDescription:
      'Dominate Enshrouded v1.0.2.4: #1 Battlemage Wand build (212-point skill tree), best wands (Candlelight & Darya’s Remorse), 250%-range Ghost Glider recipe, and top 4 base locations from Woodgard to Polaris Falls.',
    updatedDate: '2026-12-11',
    verifiedAgainst: 'v1.0.2.4 (Patch #2 + Hotfix #8 Shroud Beam Crit & Stormshield Parry Fixes)',
    quickAnswerTitle: '30-Second 1.0 Meta Picks — Best Class, Wand, Glider & Base Spot',
    quickAnswerSummary:
      'In Enshrouded 1.0 (212 max skill points), Battlemage / Wand Wizard sits at #1 S-Tier solo & co-op thanks to zero-mana ranged kiting, percentage health-leech on the Candlelight Wand (plus Darya’s Remorse & Ritual Tempest), and Hotfix #8 fixing Shroud Beam crits. For traversal, nothing beats the Legendary Ghost Glider (250% Range, Speed 25, unlocked at Scatterbone Sun Temple + Updraft skill). For bases, claim Woodgard (Springlands) early for free pre-built comfort and add a northern Albaneve / Polaris Falls outpost at endgame.',
    quickAnswerBullets: [
      '#1 Best Class Archetype (Battlemage / Wizard): Combine Wand Master, Arcane Proliferation, Water Aura, Blink, and Updraft—deals relentless elemental DPS with zero arrow/mana crafting upkeep.',
      'Best Wands in 1.0: Candlelight Wand (BiS Fire + built-in % health leech), Darya’s Remorse (Cinder’s Cradle / Darya’s Daycamp Lv.46 Shroud crit & 30% extra-bolt wand), and Ritual Tempest / Blizzard Wand (Shock/Frost stagger control).',
      'Best Glider (Ghost Glider · 250% Range / 25 Speed): Unlock at Kindlewastes Scatterbone Sun Temple and craft at Carpenter using 3 Shroud Wood + 2 Fabric + 4 Enshrouded Oil + 1 Sulfur + 1 String.',
      'Best Base Locations (2026): Woodgard (best early pre-built farm & comfort), Fort Kelvin (best walled town restoration), Nomad Highlands Plateau (central glide hub), and Polaris Falls / Albaneve cliffside (endgame ore hub).',
    ],
    cheatSheetHeading: 'Enshrouded 1.0 Meta Tier Summary — Classes, Wands, Gliders & Base Hubs',
    cheatSheetColumns: ['Category', 'Top-Tier Meta Choice', 'Exact Key Stat, Recipe or Biome Advantage'],
    cheatSheetRows: [
      {
        item: 'S-Tier Class (Solo & Co-Op)',
        locationOrCombo: 'Battlemage / Wand + Staff Hybrid',
        effectOrRequirement: 'Zero ammo cost, ranged kiting safety, Water Aura + % life-leech sustain, and Hotfix #8 Shroud Beam crit scaling.',
      },
      {
        item: 'S-Tier Co-Op Frontline / Sniper',
        locationOrCombo: 'Heavy Shield Tank & High-Ground Ranger',
        effectOrRequirement: 'Hotfix #8 restored Parry power to dropped Stormshields; Rangers melt bosses from high ledges with Explosive Arrows.',
      },
      {
        item: 'Best-in-Slot Wand (#1 Overall)',
        locationOrCombo: 'Candlelight Wand (Fire) & Darya’s Remorse',
        effectOrRequirement: 'Candlelight rolls % health-leech + multishot fire burst; Darya’s Remorse (Cinder’s Cradle / Darya’s Daycamp) delivers Lv.46 Shroud crit & 30% extra-bolt procs.',
      },
      {
        item: 'Best Glider in Game (Legendary)',
        locationOrCombo: 'Ghost Glider (250% Range · Speed 25)',
        effectOrRequirement: 'Scatterbone Sun Temple unlock → Carpenter: 3 Shroud Wood + 2 Fabric + 4 Oil + 1 Sulfur + 1 String (+ Updraft skill).',
      },
      {
        item: 'Best Early/Main Base Location',
        locationOrCombo: 'Woodgard (Springlands) or Fort Kelvin',
        effectOrRequirement: 'Pre-built stone/wood halls for instant Rested Comfort buff, flat courtyard for 18-survivor workshops, and free crops.',
      },
      {
        item: 'Best Late-Game Outpost Location',
        locationOrCombo: 'Nomad Plateau & Polaris Falls (Albaneve Edge)',
        effectOrRequirement: 'High-elevation glide launchpads cutting travel time to Silver, Gold, Coal, and Cinder’s Cradle Celestium seams.',
      },
    ],
    sections: [
      {
        id: 'best-class-and-wands-in-enshrouded-1-0',
        heading: '1. Why Battlemage + Candlelight Wand Dominates Enshrouded 1.0',
        paragraphs: [
          'Enshrouded uses an open 212-point skill web rather than locked character classes, allowing cheap Rune respecs at any Flame Altar. Across Hollow Halls gauntlets and Veilwater / Cinder’s Cradle bosses, the Battlemage (Wand + Staff + Blink/Updraft) outperforms pure melee solo because wands consume zero mana or arrows while firing on the move.',
          'Hunt down the Candlelight Wand for fire-weak undead/Fell (its percentage health-leech keeps your HP topped without chugging potions) and carry Darya’s Remorse or a Frost/Shock backup wand (Blizzard Wand / Ritual Tempest) so elemental resistances never wall your damage. Note that Hotfix #8 (v1.0.2.4) also fixed Shroud Beam failing to trigger critical hits and restored missing Parry stats on dropped Stormshields, buffing both Battle-Wizards and Sword-and-Board Tanks.',
        ],
      },
      {
        id: 'best-glider-ghost-glider-exact-recipe',
        heading: '2. Best Glider: Ghost Glider Stats (250% Range) & Exact Crafting Recipe',
        paragraphs: [
          'The Legendary Ghost Glider (250% Range, Speed 25) completely outclasses the Extraordinary Glider (200% Range, Speed 20). Unlock its schematic inside the Kindlewastes Sun Temple south of Scatterbone (many veterans altar-hop east early to snag the chest ahead of schedule), then craft it at the Carpenter using 3 Shroud Wood + 2 Fabric + 4 Enshrouded Oil + 1 Sulfur + 1 String (calculate raw Flax, Coal, and Spore sub-totals in our Enshrouded Calculator). Always pair it with the Updraft skill node for mid-air altitude boosts.',
        ],
      },
      {
        id: 'best-base-locations-2026',
        heading: '3. Top 4 Base Locations (Renovation Comfort vs. Endgame Altitude)',
        paragraphs: [
          'Because your Flame Altar cap expands up to 16 Altars by Flame Level 11, you never need to cram everything into one plot. Put your main 18-survivor crafting mansion in Woodgard (Springlands) or Fort Kelvin—claiming intact roofs, stone walls, and hearths gives you a massive Rested stamina duration bonus hours before you unlock endgame carpentry blocks. Then reserve your remaining Flame Altars as high-altitude glide towers on Nomad Highlands plateaus, Polaris Falls / Albaneve ridges, and outside Veilwater / Cinder’s Cradle ore mines.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the best class for solo play in Enshrouded 1.0?',
        answer:
          'Battlemage (Wand + Staff magic hybrid with Blink, Water Aura, Updraft, and a life-leech wand like Candlelight) offers the safest solo sustain, crowd control, and zero-ammo upkeep.',
      },
      {
        question: 'What is the best glider in Enshrouded and what materials does it need?',
        answer:
          'The Legendary Ghost Glider (250% Range, Speed 25). Once unlocked at the Kindlewastes Sun Temple near Scatterbone, craft it at the Carpenter with 3 Shroud Wood, 2 Fabric, 4 Enshrouded Oil, 1 Sulfur, and 1 String.',
      },
      {
        question: 'Should I build a base from scratch or take over a pre-built town like Woodgard?',
        answer:
          'Claiming a pre-built location like Woodgard or Fort Kelvin early is far faster because existing stone walls, roofs, and fireplaces immediately boost your Rested Comfort stamina buff while offering flat space for Seedbeds and all 18 survivors.',
      },
    ],
  },
  {
    gameSlug: 'enshrouded',
    topicSlug: 'how-to-get-metal-scraps',
    targetQuery: 'enshrouded how to get metal scraps',
    evidenceSource: "US Google Autocomplete Top-5 ('enshrouded how to get metal scraps')",
    title: 'Enshrouded 1.0: How to Get Metal Scraps Fast (Best Farm Routes & Respawn Loop)',
    h1: 'How to Get Metal Scraps Fast in Enshrouded (Best Farm Routes & Ratios)',
    metaDescription:
      'Fastest ways to farm Metal Scraps in Enshrouded 1.0 (v1.0.2.5): Rookmore Scavenger camps, Braelyn Bridge & Longkeep salvage loops, 2:1 Metal Sheets ratio, and server-reset respawns.',
    updatedDate: '2026-12-17',
    verifiedAgainst: 'v1.0.2.5 (Patch #2 · Hotfix #9 Build 1326332)',
    quickAnswerTitle: '30-Second Answer — Fastest Way to Farm Metal Scraps',
    quickAnswerSummary:
      'You cannot mine Metal Scraps from ore veins in Enshrouded. Instead, smash iron cages, metal railings, barrels, and scrap heaps inside Scavenger camps—starting with Rookmore (north of Braelyn Bridge) and Longkeep ruins—while looting every defeated Scavenger. Convert 2 Metal Scraps + 1 Charcoal into 1 Metal Sheet at the Blacksmith Forge.',
    quickAnswerBullets: [
      '#1 Early Farm Spot (Rookmore, Springlands): Clear Lv.3–5 Scavengers and smash every crate, iron pot, and glowing scrap pile for 30–50 Metal Scraps per 4-minute run.',
      'Zero-Combat Salvage (Longkeep Ruins): Break hanging iron cages, gates, and metal debris with a Pickaxe for 12–20 free Metal Scraps in your first 10 minutes.',
      'Instant Respawn Loop: Place a fast-travel Flame Altar 30–40 meters outside Rookmore (never overlapping the camp boundary), then exit to Main Menu and reload to reset every pile.',
      'Early Bottleneck Priority: Spend scraps first on Lockpicks (1 Scrap + 1 Twig), Nails (1 Scrap → 2 Nails), and Metal Sheets (2 Scraps + 1 Charcoal) for the Grappling Hook & Smelter.',
    ],
    cheatSheetHeading: 'Enshrouded v1.0.2.5 Top Metal Scrap Farming Locations',
    cheatSheetColumns: ['Location & Region', 'Expected Yield / Run', 'Best Method & Reset Tip'],
    cheatSheetRows: [
      {
        item: 'Rookmore (NW of Braelyn Bridge)',
        locationOrCombo: '30–50 Metal Scraps + Rags',
        effectOrRequirement: 'Clear Lv.3–5 Scavengers and smash wooden/metal crates, iron pots, and scrap heaps along walkways.',
      },
      {
        item: 'Scavenger Hill & Braelyn Bridge',
        locationOrCombo: '20–30 Metal Scraps',
        effectOrRequirement: 'Drop a starter Flame Altar just outside camp borders for 90-second glide & loot loops.',
      },
      {
        item: 'Longkeep Ruins (Starting Zone)',
        locationOrCombo: '12–20 Metal Scraps (Zero Combat)',
        effectOrRequirement: 'Use a Pickaxe or heavy axe to break hanging cages, iron gates, and courtyard metal debris.',
      },
      {
        item: 'Pikemead’s Reach Outskirts',
        locationOrCombo: '45–70 Metal Scraps (Mid-Game)',
        effectOrRequirement: 'High density of metal carts, weapon racks, and elite Scavengers dropping 3–5 scraps per kill.',
      },
    ],
    sections: [
      {
        id: 'rookmore-and-longkeep-scrap-loop',
        heading: '1. The 5-Minute Rookmore + Braelyn Bridge Salvage Loop',
        paragraphs: [
          'Because Metal Scraps cannot be smelted from Copper or Iron Ore, running out of scraps stalls your Grappling Hook, Lockpicks, and Blacksmith Smelter. The fastest early loop starts right after crossing Braelyn Bridge: glide northwest into Rookmore, clear the low-level Scavengers, and smash every iron cage, brazier, and scrap pile with your Pickaxe.',
          'Always place your fast-travel Flame Altar at least 30–40 meters outside the camp perimeter. Any container, enemy, or destructible prop inside a Flame Altar build zone is permanently protected from respawning. Keeping the camp outside the border lets you quit to the Main Menu and reload for instant 40-scrap resets.',
        ],
      },
      {
        id: 'metal-sheets-and-lockpicks-priority',
        heading: '2. Exact Metal Scrap Crafting Priorities (Metal Sheets, Lockpicks & Nails)',
        paragraphs: [
          'Do not burn your first 50 Metal Scraps on decorative blocks. Reserve 5–8 scraps for Lockpicks (1 Metal Scrap + 1 Twig) so you never leave Gold or Silver chests locked inside Ancient Spires, craft Nails (1 Metal Scrap → 2 Nails) for Large Chests, and feed the rest into the Blacksmith Forge at 2 Metal Scraps + 1 Charcoal → 1 Metal Sheet to unlock your Grappling Hook, Scrappy Armor, and Smelter.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you craft Metal Scraps from Iron or Copper Ore in Enshrouded?',
        answer:
          'No. Metal Scraps cannot be smelted from raw ore; they must be looted from Scavengers, salvage piles, and destructible iron props in ruins and camps.',
      },
      {
        question: 'Why did Metal Scraps stop respawning at my farm spot?',
        answer:
          'If a Flame Altar boundary overlaps the camp or ruin, the game protects that area from resetting. Move your Flame Altar 30+ meters away, then return to the Main Menu and reload to refresh all loot.',
      },
    ],
  },
  {
    gameSlug: 'enshrouded',
    topicSlug: 'best-bow',
    targetQuery: 'enshrouded best bow',
    evidenceSource: "US Google Autocomplete Top-5 ('enshrouded best bow')",
    title: 'Enshrouded 1.0 Best Bow Tier List — Shortbow vs Longbow, Arrows & Ranger Build',
    h1: 'Best Bow in Enshrouded 1.0: Endgame Tier List, Arrows & Ranger Setup',
    metaDescription:
      'Best bows in Enshrouded 1.0 (v1.0.2.5): endgame Legendary 0.6s Shortbow vs 1.0s Longbow picks, Explosive Arrow II boss melt, and mandatory Ranger skill nodes.',
    updatedDate: '2026-12-17',
    verifiedAgainst: 'v1.0.2.5 (Patch #2 · Hotfix #9 Build 1326332)',
    quickAnswerTitle: '30-Second Answer — Best Bow & Arrow Setup in Enshrouded 1.0',
    quickAnswerSummary:
      'For sustained boss DPS and Explosive Arrow II spam, endgame Legendary Shortbows (0.6s draw speed) such as Wolf’s Snarl, Shadowbane, and high-level Cinder’s Cradle / Albaneve chest drops outperform slow 1.0s Longbows in real combat. Pair a 0.6s Shortbow with Multi Shot, Bee Sting, Eagle Eye, and Explosive Arrow II.',
    quickAnswerBullets: [
      'S-Tier Archetype (0.6s Shortbow): Fastest draw speed triggers Multi Shot and Explosive Arrow II nearly twice as often as Longbows while minimizing mid-air stamina drain.',
      'A-Tier Sniper Archetype (1.0s Longbow): Higher per-arrow sheet damage (e.g., Forsaken / Wildwood Longbow) shines for stealth openers and co-op backline play.',
      'Best Boss Ammo (Explosive Arrow II + Stun Arrows): Craft stacks at the Hunter for Hollow Halls and bosses; save cheap Bone/Iron arrows or a backup Wand for trash mobs.',
      'Core Ranger Skill Spine: Rush Multi Shot + Bee Sting (mid-air hover aim) + Ranger (+15% Crit & Stamina) + Double Jump / Updraft.',
    ],
    cheatSheetHeading: 'Enshrouded v1.0.2.5 Bow Archetype & Endgame Progression Comparison',
    cheatSheetColumns: ['Bow Tier & Archetype', 'Draw Speed', 'Best Use Case & Farming Source'],
    cheatSheetRows: [
      {
        item: 'S-Tier · Legendary Shortbows (Shadowbane / Wolf’s Snarl / Max-Level Drops)',
        locationOrCombo: '0.6s Draw Speed',
        effectOrRequirement: 'Top sustained DPS for bosses & Hollow Halls; farm Ornate Gold Chests in Kindlewastes, Albaneve & Cinder’s Cradle.',
      },
      {
        item: 'A-Tier · High-Crit Legendary Longbows (Forsaken / Wildwood Longbow)',
        locationOrCombo: '1.0s Draw Speed',
        effectOrRequirement: 'Highest single-shot headshot burst for opening stealth snipes and safe co-op backline DPS.',
      },
      {
        item: 'B-Tier · Craftable Progression Bows (Hunter’s / Recurve / Iron-Tier)',
        locationOrCombo: '0.6s–1.0s Draw Speed',
        effectOrRequirement: 'Reliable Lv.10–25 leveling bridge until you unlock high-tier Sun Temple and Cinder’s Cradle Gold Chests.',
      },
      {
        item: 'Best Boss Ammo · Explosive Arrow II + Stun Arrows',
        locationOrCombo: 'Hunter Crafting Bench',
        effectOrRequirement: 'Explosive Arrow II scales aggressively with Multi Shot procs; Stun Arrows interrupt flying bosses and Fell knights.',
      },
    ],
    sections: [
      {
        id: 'shortbow-vs-longbow-dps-breakdown',
        heading: '1. Why 0.6s Shortbows Beat 1.0s Longbows in Real Boss Fights',
        paragraphs: [
          'Every bow in Enshrouded uses either a 0.6-second Shortbow draw or a 1.0-second Longbow draw. While Longbows display slightly higher single-shot numbers on the tooltip, combat in Hollow Halls and Cinder’s Cradle rarely lets you stand still for a full second. A 0.6s Legendary Shortbow fires faster, procs Multi Shot far more frequently, and lets you fire 2–3 shots during a single Bee Sting mid-air hover before dodging.',
          'Upgrade your Legendary Shortbow through all 5 Rune enhancement tiers at the Blacksmith—prioritize rolls with +Crit Chance, +Crit Damage, and +Piercing/Shroud damage multipliers rather than raw stamina cost reduction.',
        ],
      },
      {
        id: 'ranger-skill-tree-and-ammo-economy',
        heading: '2. Mandatory Ranger Skills & Avoiding Arrow Burnout',
        paragraphs: [
          'Lock in Multi Shot, Bee Sting, Eagle Eye, Sharpshooter, and Ranger early, then branch into Double Jump and Updraft so you can stay airborne above melee swarms. To avoid spending half your session farming twigs and feathers, carry one zero-ammo backup Wand for weak trash mobs and reserve Explosive Arrow II strictly for bosses, elites, and dense Hollow Halls pulls.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where do you farm Legendary endgame bows in Enshrouded?',
        answer:
          'Farm Ornate Gold Chests inside high-level zones (Kindlewastes Sun Temples, Albaneve Summits, and Cinder’s Cradle landmarks). Drop a Flame Altar outside the chest radius and reload to target high-level Legendary Shortbows.',
      },
      {
        question: 'How do you avoid running out of arrows as a Ranger?',
        answer:
          'Use cheap Bone/Fossilized Bone or Iron Arrows (or a zero-ammo backup Wand) on weak trash mobs, and save Explosive Arrow II and high-tier metal arrows strictly for elites, Hollow Halls packs, and bosses.',
      },
    ],
  },
];
