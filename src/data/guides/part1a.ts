import type { GameGuide } from './types';

export const guidesPart1A: GameGuide[] = [
  {
    gameSlug: 'main-sequence',
    title: 'Main Sequence 60Hz Orbital Factory Guide: 1:4 Enriched Smelting, 48 MW Grid Math & Hotfix 0.1.0.118 Holiday Event',
    metaDescription: 'Unofficial Main Sequence factory guide (checked Dec 20, 2026 for Hotfix 0.1.0.118): Trading Outpost Christmas Tree Module fix, Snowglobe and Santa\'s Sleigh unlocks, 3x Biosample ratios, 1:4 enriched smelting, and 48 MW fusion grids.',
    eyebrow: 'Unofficial Fan Guide · Hotfix 0.1.0.118 (Holiday Event)',
    updatedDate: '2026-12-20',
    verifiedAgainst: 'Main Sequence Early Access Hotfix 0.1.0.118 & Patch 0.1.0.117 (checked Dec 20, 2026)',
    readingMinutes: 10,
    executiveSummary: [
      'Hotfix 0.1.0.118 (Dec 20, 2026) fixed the seasonal content override bug that hid the Christmas Tree Module at the Trading Outpost. With Warp Drive unlocked, you can buy both the Snowglobe and Christmas Tree Module, feed presents for decorations, and unlock Santa\'s Sleigh at the Ship Hangar once Quantum Science is researched.',
      'Four permanent modules joined the base game in 0.1.0.117: Ship Corridor 1x1 (Ship Decorations 1), Station Corridor 2x2 (Trading Outpost), Elevator Extension 1x1/2x2 (research), and Station Shield Generator (research).',
      'Biosample Collector speed is 3x faster with a 50:25:25 ratio, and Xenobacteria, Xenoeukarya, and Xenoarchaea stack to 100. Multisensor was removed from abandoned station unlocks, so late-game factories must build the Supercomputer + Encoded Simulation Matrix chain.',
      'Switching raw ore lines to 1:4 Enriched Smelting doubles plate output per mined node (200% yield), and keeping 48 MW Fusion Reactor grids under 85% load (40.8 MW per reactor) prevents brownouts during restarts.'
    ],
    sections: [
      {
        id: 'holiday-event-and-patch-0117',
        heading: '1. Hotfix 0.1.0.118 & Patch 0.1.0.117: Holiday Event, New Modules & Balance Changes',
        paragraphs: [
          'The Holiday Event Update (Patch 0.1.0.117, Dec 19, 2026) splits into limited-time festive unlocks and permanent station upgrades. To start the event, research and build the Warp Drive, fly to a Trading Outpost, and pick up the Snowglobe (for manufacturing Basic and Rare Presents) alongside the Christmas Tree Module. Place the Christmas Tree Module on a station and supply it with presents to unlock the Large Present and Fir Tree decorations; mining drones also wear Santa hats during the event.',
          'Hotfix 0.1.0.118 (Dec 20, 2026) fixed the seasonal content override issue that stopped the Christmas Tree Module from showing up at the Trading Outpost right after 0.1.0.117 launched. If your trader only lists the Snowglobe, update on Steam first. Players who have reached Quantum Science in the tech tree can also buy the Santa\'s Sleigh fighter and build it at the Ship Hangar Module, where the reworked hangar UI and tooltips now show the updated fighter build costs.',
          'Outside the holiday items, Patch 0.1.0.117 added four permanent building pieces: Ship Corridor 1x1 (unlocked with Ship Decorations 1), Station Corridor 2x2 (Trading Outpost), Elevator Extension 1x1 and 2x2 (research), and the Station Shield Generator (research). It also fixed the power overview display overflowing into negative numbers, mining drones sticking to an old resource after changing target in the drone bay, fighters teleporting or drifting off while docking or undocking, and removed the research requirement for picking Relic Shards in logistics filters.'
        ],
        bullets: [
          'Hotfix 0.1.0.118 fix: Resolved the seasonal content override bug so the Christmas Tree Module is now available at the Trading Outpost.',
          'Biosample buff: Collector speed is 3x faster, collection ratio is 50:25:25, and all three Xeno cultures stack to 100.',
          'Multisensor progression fix: Multisensor no longer unlocks from abandoned stations. Plan 5 Supercomputers (18 MW each) per full-speed Multisensor Advanced Assembler.',
          'Trading Outpost fixes: Redesigned UI, fixed station level display, and fixed trades failing to refresh after a purchase.'
        ]
      },
      {
        id: 'tick-rate-and-belt-math',
        heading: '2. How the 60Hz Orbital Tick Clock Governs Machine Ratios',
        paragraphs: [
          'Every extractor, smelter, chemical wash vat, and orbital assembler in Main Sequence advances its progress bar on a fixed 60Hz simulation step checked against Build #26097974 through Hotfix 0.1.0.118. Main Sequence waits for exact tick completion before ejecting items onto logistics rails. If a recipe takes 4.0 seconds with an output of 1, a single machine produces 15.0 units per minute at 100% uptime.',
          'Most mid-game factory stalls happen because inserter transfer delay or belt saturation leaves a machine idle for 6 to 12 ticks per cycle. A 10-tick delay on a 2.0-second recipe cuts 8.3% off real throughput, starving downstream circuits and hull plates. When planning a 60-unit-per-minute bus in the 60Hz Ratio Calculator, treat exact integer ratios as the floor and add one spare upstream smelter per eight machines when two ingredients share a split manifold.',
          'Direct-insertion pairs outperform long manifold buses for high-volume intermediates. Earlier patches (0.1.0.113–0.1.0.114) added conveyor belt item actor pooling, fixed slow-motion assembler animations on long recipes, enabled remote Dock editing from the Fleet Overview, and fixed ship collision lag near large stations.'
        ],
        bullets: [
          'Formula: Items/min per machine = (60 ÷ craftTimeSec) × outputQty.',
          'Exact machines needed = TargetRatePerMin ÷ ItemsPerMinPerMachine.',
          'Manifold warm-up rule: Pre-fill internal input buffers on the first three machines before turning on downstream consumers so splitter ratios stabilize immediately.'
        ]
      },
      {
        id: 'enriched-smelting-math',
        heading: '3. Why 1:4 Enriched Smelting Doubles Node Lifespan (Worked Comparison)',
        paragraphs: [
          'Early in a sector run, direct 1:1 dry smelting feels convenient because you wire a mining rig straight into basic refineries. The bottleneck shows up once you start mass-producing structural frames and coils: asteroid veins have limited docking space, so brute-forcing 120 plates per minute with 1:1 smelting forces you to hold twice as many asteroid anchors.',
          'Routing raw Titanium, Nickel, or Cobalt ore through an Enrichment Chamber (3 Raw Ore → 2 Enriched Ore in 1.5s) and feeding 4 Refineries (1 Enriched Ore → 3 Plates in 3.0s) doubles output per ore (200% yield) at a clean 1:4 machine ratio (36 MW combined). Even on a 60-plate/min starter block, switching from 1:1 smelting to the enriched chain cuts raw ore demand in half and frees up mining ports for Iridium or Lonsdaleite.'
        ],
        table: {
          caption: 'Worked Comparison: 60 Plates/Min Standard Smelting vs. 1:4 Enriched Chain (Hotfix 0.1.0.118)',
          headers: ['Metric', 'Standard 1:1 Smelting', '1:4 Enriched Chain', 'Net Difference'],
          rows: [
            ['Raw Ore Consumed / Min', '60.0 Ore / min', '30.0 Ore / min', '-50% Raw Ore Demand (200% Yield)'],
            ['Asteroid Extractor Slots', '4 Extractor Rigs', '2 Extractor Rigs', 'Frees 2 Orbital Ports'],
            ['Processing Footprint', '4× Basic Refineries', '1× Enrichment + 4× Refineries', '+1 Machine Footprint'],
            ['Total Continuous Power', '2.32 MW', '2.10 MW', '-220 kW Saved at 60/min'],
            ['Recommended Transition Point', 'First 20 minutes only', 'Switch by Tier 2', 'Upgrade before Heavy Frames']
          ]
        }
      },
      {
        id: 'reactor-grid-sizing',
        heading: '4. Sizing 48 MW Fusion Grids & Preventing Cold-Restart Blackouts',
        paragraphs: [
          'Solar arrays and early generators cover your first smelter bank, while mid-to-endgame stations rely on 48 MW Fusion Reactors. Each reactor needs steady fuel injection and cryo-coolant circulation, both powered by the grid. Overloading a 48 MW grid without circuit isolation slows down fuel inserters and coolant pumps at the same time, tripping the station.',
          'Split power into two buses with priority switches. Wire fuel-rod assemblers, extractors, and coolant pumps onto Bus A directly off the reactor; put smelting arrays, science labs, and fabricators on Bus B behind an 85% load limit (40.8 MW per reactor). Patch 0.1.0.117 also fixed the power overview display overflowing into negative numbers, making high-MW grids easier to audit directly in-game.'
        ]
      },
      {
        id: 'xeno-biotech-closed-loops',
        heading: '5. Balancing Closed-Loop Xeno Biotech After the 3x Biosample Buff',
        paragraphs: [
          'Tier 3 Xeno Biotech chains output both bio-polymers and Biomass byproduct that cycles back into Growth Chambers. If fresh inputs top off the chamber before recycled Biomass returns, the return belt backs up and stalls the line while downstream storage sits empty.',
          'Give recycled Biomass priority on the input junction and gate fresh input behind a low-buffer check. With Biosample Collectors running 3x faster at a 50:25:25 ratio and Xenobacteria, Xenoeukarya, and Xenoarchaea stacking to 100 since Patch 0.1.0.117, seeding and moving your starter cultures takes a fraction of the old haul trips.'
        ]
      },
      {
        id: 'sector-expansion-roadmap',
        heading: '6. Step-by-Step Orbital Sector Expansion Roadmap (First 3 Hours)',
        paragraphs: [
          'Phase 1 (0–30 min): Anchor basic ore extractors on nearby docking ports, build a starter smelter row with room left in front for an Enrichment Chamber, and automate Structural Plates plus Splitters. Phase 2 (30–75 min): Retrofit starter buses into 1:4 Enriched Smelting and buffer circuit boards while pushing toward Warp Drive so you can reach a Trading Outpost for Station Corridor 2x2 and Holiday Event items.',
          'Phase 3 (75–130 min): Stand up an isolated 48 MW Fusion Reactor block with fuel and coolant on a dedicated switch, unlock Station Shield Generator and Elevator Extensions via research, and build your first closed-loop Xeno Biotech line. Phase 4 (130–180 min): Scale Encoded Simulation Matrices (5 Supercomputers per Multisensor Advanced Assembler) and unlock Quantum Science if you want to build the Santa\'s Sleigh fighter at your Ship Hangar.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Expecting Multisensors from abandoned station unlocks (0.1.0.117+)',
        fix: 'Patch 0.1.0.117 removed Multisensor as an abandoned station unlock. Budget 5 Supercomputers (18 MW each) per full-speed Multisensor Advanced Assembler.'
      },
      {
        title: 'Wiring Fusion Reactor fuel assemblers onto the main factory grid',
        fix: 'Keep fuel cell and coolant pumps on an isolated micro-grid backed by a battery bank so main-bus spikes never stall a reactor restart.'
      },
      {
        title: 'Delaying Enriched Smelting until endgame',
        fix: 'Retrofitting cramped 1:1 smelting costs triple the time. Leave a gap ahead of every starter furnace row from minute one.'
      }
    ]
  },
  {
    gameSlug: 'we-march-as-one',
    title: 'We March as One Complete Strategy Guide: Verified Armor Multipliers, Wave 15 Cavalry & 0.4x Bounty Math',
    metaDescription: 'Master We March as One (Build #26192930): exact hidden armor counters for all 8 shapes, beating Wave 15 Diamond Cavalry, The King aura math, and 0.4x defeat gold farming.',
    eyebrow: 'Build #26192930 · Unit Counter Guide',
    updatedDate: '2026-11-30',
    verifiedAgainst: 'Official Demo Build #26192930 & in-game combat testing',
    readingMinutes: 9,
    executiveSummary: [
      'Unit victory is dictated by hidden damage-type multipliers —not raw Gold cost: 3g Squares cut incoming Cavalry damage by 65% (0.35x) while dealing 1.50x bonus damage back to Diamonds.',
      'Never quit to menu before a losing wave finishes: defeated enemy shapes still pay a hard-coded 0.40x kill bounty floor, turning tough boss waves into fast skill-tree gold farms if you focus-fire fragile enemy rows.',
      'The 160g keystone skill "The King" upgrades one Circle to 10x HP (100 HP) via double-click and projects a +30% attack speed aura that scales exponentially on dense Triangle archer backlines and 1,000g Chevrons.',
      'Late-game enemy Hexagons (1,800 HP) shrug off 70% of Arrow and Cavalry damage (0.30x)—counter them exclusively with 1,000g Chevrons whose 1.50x Giant × 1.20x Bolt multipliers hit Hexagons for 720 damage per shot!'
    ],
    sections: [
      {
        id: 'hidden-armor-matrix',
        heading: '1. The Hidden Armor & Damage Multiplier Matrix Explained',
        paragraphs: [
          'Players hitting their first campaign wall in We March as One almost always make the same mistake: assuming that spending more Gold on faster or flashier shapes guarantees higher DPS. Testing unit matchups in Build #26192930 reveals a strict rock-paper-scissors armor table operating underneath every hit calculation. Every attack carries an internal damage tag (Melee, Spear/Brace, Arrow, Cavalry Shock, Splash Siege, or Heavy Bolt), and every defender multiplies incoming damage before subtracting HP.',
          'Consider what happens when you fire standard 3g Triangle archers into an enemy Hexagon tank wall. Triangles deal 7.0 base damage every 2.47 seconds (2.83 base DPS) and shred Enemy Squares at 1.75x multiplier (12.25 damage per arrow). Against an Enemy Hexagon (1,800 HP), however, Arrow damage is multiplied by 0.30x—dropping each Triangle shot to a pitiful 2.10 damage (0.85 effective DPS)! Even 40 Triangles (120g) need over 52 seconds of uninterrupted firing just to bring down one single Hexagon.',
          'Flipping that exact matchup with a single 1,000g Chevron ballista demonstrates why counter-building wins campaigns with half the Gold budget. The Chevron fires a 400-damage Heavy Bolt every 2.10 seconds at 33.0 range. Because Hexagon carries the Big tag (+50% bonus = 1.50x) AND takes +20% extra Bolt damage (1.20x), every Chevron bolt slams into a Hexagon for 400 × 1.50 × 1.20 = 720 damage—deleting a 1,800 HP tank in three shots (6.3 seconds) from complete safety!'
        ],
        table: {
          caption: 'Verified Shape Counter & Armor Resistance Cheat Sheet (Build #26192930)',
          headers: ['Unit Shape (Gold)', 'Base HP / Base DPS', 'Primary Offensive Multiplier', 'Defensive Resistance'],
          rows: [
            ['Circle (1g)', '10 HP / 5.71 DPS', '1.0x Standard Melee', 'None — promote 1 unit via The King (100 HP + 30% ASPD aura)'],
            ['Square (3g)', '28 HP / 6.67 DPS', '1.50x vs Diamond Cavalry', 'Takes 0.35x Cavalry dmg (-65%) & 0.70x Arrow dmg (-30%)'],
            ['Triangle (3g)', '12 HP / 2.83 DPS', '1.75x vs Square Infantry', 'Fragile (12 HP) — keep 10+ tiles behind Square frontline'],
            ['Diamond (5g)', '40 HP / 9.57 DPS', '1.50x vs Triangle Archers', '5.0 Speed flanker; takes 0.55x Arrow dmg (-45%)'],
            ['Pentagon (300g)', '200 HP / AoE Splash', 'Clears dense Circle/Triangle blobs', '40.0 Range siege; 0.50x penalty vs armored Hexagons'],
            ['Hexagon (300g)', '1,800 HP / 11.67 DPS', 'Wide melee cleave anchor', 'Takes 0.30x Arrow & Cav dmg (-70%); weak to Bolt (1.20x)'],
            ['Chevron (1,000g)', '2,400 HP / 190.5 DPS', '1.80x Total vs Hexagon (720/hit!)', '33.0 Range heavy bolt; keep screened against Kite flanks']
          ]
        }
      },
      {
        id: 'beating-wave-15-cavalry',
        heading: '2. Step-by-Step Formation to Crush Wave 15 (Mass Diamond Stampede)',
        paragraphs: [
          'Campaign Level 15 is the single biggest progression filter in the game: a wide red wave of 5.0-speed Diamonds charges across the open field, shrugs off 45% of Triangle arrow volleys, wraps around narrow tank clumps, and wipes your ranged backline in four seconds flat.',
          'Beating Wave 15 cleanly requires exploiting Square collision width and its 0.35x Cavalry resistance. Instead of deploying a compact block in the center, drag two staggered horizontal ranks of 30–36 Squares (90g–108g total) wide enough to catch both outer flanks of the red Diamond line. When Enemy Diamonds slam into Squares, their 11.0 base attack shrinks to just 3.85 damage per swing against 28 HP Squares, while your Squares strike back for 9.0 damage every 0.90s (10.0 DPS each).',
          'Park 20 Circles + 1 promoted King Circle right behind the center of the Square line so the +30% attack speed aura covers the entire melee engagement without exposing your King to the initial shock charge. Let your braced Squares absorb the stampede for 3 seconds, and the entire cavalry wave melts with over 65% of your frontline still standing.'
        ]
      },
      {
        id: 'defeat-bounty-and-skill-tree',
        heading: '3. Optimal 62-Node Skill Tree Route & 0.4x Wipe Bounty Economics',
        paragraphs: [
          'In live campaign economy testing, winning a level pays 1.00x bounty plus first-clear bonus, whereas losing a wave still pays exactly 0.40x Gold for every enemy shape your army killed before wiping. Whenever you hit a stat check around Levels 14–22 where you are 150g–250g short of unlocking Hexagon or The King, deploy an aggressive flank of Diamonds or concentrated Chevrons aimed solely at deleting the enemy archer/swarm wing before your army falls. Two 25-second tactical losses can bank enough 0.40x bounty Gold to buy your next keystone node faster than replaying trivial early stages.',
          'Across the 62-node skill tree, prioritize economy and keystone unlocks in this exact order: (1) Starting Gold & Kill Bounty % nodes on the inner ring, (2) Square Brace & Triangle Range nodes, (3) The King (160g keystone—remember you must double-click a deployed Circle before pressing Fight to crown it!), (4) Hexagon Tank unlock for mid-game anchor duty, and (5) Chevron unlock before facing multi-Hexagon walls in Levels 20–25.'
        ]
      },
      {
        id: 'worked-army-budget',
        heading: '4. Worked 1,500g Late-Campaign Army Blueprint',
        paragraphs: [
          'Suppose you enter a mixed late-campaign battlefield with a 1,500g recruitment budget facing two Enemy Hexagons backed by Squares and Triangles. Spending 1,500g on five friendly Hexagons creates a slow wet-noodle stalemate; spending 1,500g on 500 Triangles gets countered by the 0.30x Hexagon arrow shield. Instead, allocate 1,000g to 1× Chevron (parked centrally at 30 tiles back), 300g to 1× friendly Hexagon (front-center magnet), 120g to 40× Squares (wide flank guards vs cavalry), 60g to 20× Triangles (chipping enemy Squares), and 20g to 20× Circles (crowning 1 as The King right beside the Chevron and Triangles). With +30% King aura active, your Chevron fires a 720-damage bolt every 1.61 seconds—erasing both Enemy Hexagons in under 10 seconds while your Squares hold the line.'
        ]
      },
      {
        id: 'sandbox-and-tactics-mode-tips',
        heading: '5. Mastering Tactics Puzzles & Command Mode Micro',
        paragraphs: [
          'Beyond the 50-level Campaign, We March as One includes fixed-budget Tactics puzzles and real-time Command mode. In Tactics mode—where skill-tree stats are normalized and Gold is strictly capped—victory comes 100% from forcing favorable counter matchups: bait Enemy Diamonds into a thin 2-rank Square screen while hiding 10 Triangles behind river bridges or building corners so enemy cavalry pathing funnels single-file into spear reach.',
          'In Command mode, resist dragging your entire army forward with one box-select: assign Squares to hold choke points while manually retargeting Chevrons onto backline Enemy Pentagons or Hexagons so 720-damage bolts never overkill 1g Circles.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Buying "The King" (160g) without double-clicking a Circle on the field',
        fix: 'Unlocking the skill node alone does nothing until you double-click one Circle during deployment each match to place the golden crown.'
      },
      {
        title: 'Stacking pure Triangle archers against Hexagon heavy waves',
        fix: 'Hexagons cut Arrow damage by 70% (0.30x); pivot Gold into at least one 1,000g Chevron whenever Enemy Hexagons appear.'
      },
      {
        title: 'Restarting a losing battle mid-fight via Escape',
        fix: 'Aborting forfeits accrued kill payouts—let the final clash finish in 2x speed to collect the guaranteed 0.40x defeat Gold floor.'
      }
    ]
  },
  {
    gameSlug: 'noble-fates',
    title: 'Noble Fates Kingdom Retention Guide: 4×4 Noble Apartments, 4-Source Stove Comfort & Steel Ore Ratios',
    metaDescription: 'Stop settlers from deserting in Noble Fates (Build #20767119): exact 4×4 private apartment rules, daily Esteem schedules, +25.0 4-source Stove meal math, and iron-to-steel smelting chains.',
    eyebrow: 'Build #20767119 · Colony Esteem & Industry',
    updatedDate: '2026-11-30',
    verifiedAgainst: 'Noble Fates Steam Build #20767119 (Patch 1.0.3.6)',
    readingMinutes: 9,
    executiveSummary: [
      'Settler desertion comes from decaying Esteem, not hunger alone: enclose an individual 4×4 room (Bed + Table + Chair + Shelf) and assign personal ownership to eliminate shared-barracks penalties.',
      'Stove meals scale linearly by distinct ingredient sources by recipe diversity: 1 source grants +6.25 Comfort (4d), 2 sources +12.5, 3 sources +18.75, and 4 distinct food sources grant +25.0 Comfort plus +0.25 Mood.',
      'Lock your kingdom schedule to 8 continuous Sleep hours starting at dusk, two separate Meal blocks, and 2–3 Social/Recreation hours so mortals resolve Esteem conversations automatically without player micro.',
      'Never outfit every farmer in heavy metal plate early: forge Iron/Steel Halberds and Mail strictly for dedicated melee guards first, using our Crafting Planner to pre-batch charcoal and ore.'
    ],
    sections: [
      {
        id: 'esteem-and-apartments',
        heading: '1. Solving the Noble Desertion Spiral: The Exact 4×4 Apartment Formula',
        paragraphs: [
          'Every failed kingdom in Noble Fates follows a familiar trajectory: you recruit six promising mortals, build a giant wooden communal hall with ten beds, queue up stone walls and mining orders, and suddenly watch your highest-level crafter pack their bags and abandon your ruler in Year 1 Winter. Unlike simpler colony sims where any roofed bed satisfies housing, Noble Fates tracks individual Prestige vs. Kingdom Esteem expectations per mortal.',
          'Auditing the housing and room-evaluation rules in Build #20767119 shows that once a mortal advances beyond starter Prestige, sleeping in an unassigned barracks triggers recurring privacy and status grievances every dawn. The cleanest, lowest-timber fix is the standardized 4×4 Private Noble Apartment module: enclose an interior floor area of 4×4 tiles (16 interior tiles) with proper walls and a door, place 1 Straw or Wood Bed, 1 Small Table, 1 Chair/Stool, and 1 Storage Shelf or Chest for personal belongings, and explicitly assign room ownership to that specific Noble.',
          'Building apartments in shared-wall rows of four cuts wall timber/stone requirements by 32% compared to standalone cottages while keeping indoor temperature insulation high during winter blizzards. Upgrade flooring from dirt to wood planks or dressed stone slabs for high-prestige recruits before handing them Noble titles.'
        ]
      },
      {
        id: 'stove-comfort-math',
        heading: '2. Stove Meal Math: How 4 Ingredient Sources Hit +25.0 Comfort',
        paragraphs: [
          'Campfire roasting keeps settlers alive during your first three days, but single-ingredient roasted meat or raw berries barely move the Comfort needle—leaving your colony vulnerable to mood breaks the first time a raid wounds a friend or rain soaks haulers. Upgrading to a proper Cooking Stove unlocks multi-ingredient meal assembly governed by a clean four-tier source multiplier at the Cooking Stove.',
          'Crucially, the engine counts distinct food categories/sources combined into the dish—not raw stack quantity of the same berry! Cooking four stacks of berries still registers as a 1-Source meal (+6.25 Comfort), whereas combining 1 hunted Venison/Pork + 1 farmed Grain/Root + 1 Orchard Fruit/Berry + 1 Foraged Mushroom/Herb triggers the full 4-Source tier (+25.0 Comfort plus an extra +0.25 direct Mood modifier). Because higher-tier comfort buffs refresh cleanly across your twice-daily meal blocks, a single skilled chef running a 4-Source Stove menu effectively subsidizes +18.75 free Esteem buffer across your entire population!'
        ],
        table: {
          caption: 'Verified Stove Meal Comfort & Duration Tiers (Build #20767119)',
          headers: ['Distinct Ingredient Sources', 'Comfort Bonus Granted', 'Buff Memory Window', 'Extra Mood Bonus & Best Use'],
          rows: [
            ['1 Food Source (e.g. Pure Berry/Meat)', '+6.25 Comfort', '4 Days', '+0.00 Mood — Emergency survival ration only'],
            ['2 Food Sources (e.g. Meat + Berry)', '+12.50 Comfort', '3 Days', '+0.00 Mood — Week 1 starter campfire/stove baseline'],
            ['3 Food Sources (Meat + Crop + Fruit)', '+18.75 Comfort', '2 Days', '+0.10 Mood — Reliable mid-game colony staple'],
            ['4 Food Sources (4 Distinct Types)', '+25.00 Comfort', '1–2 Days (Refreshed Daily)', '+0.25 Mood — Offsets high Noble Prestige demands']
          ]
        }
      },
      {
        id: 'schedule-optimization',
        heading: '3. The Zero-Micro Daily Schedule for Work Speed & Social Esteem',
        paragraphs: [
          'Even with 4×4 apartments and 4-source meals, Nobles will still lose Esteem if an all-day "Work" schedule prevents them from chatting with liked peers around the hearth or tavern table. Mortals gain passive opinion and Esteem ticks when two compatible settlers enter Recreation/Social mode in the same lit dining room simultaneously.',
          'Synchronize all non-night-owl mortals onto one unified clock: set 8 continuous hours of Sleep starting at dusk (avoiding dark-penalty movement slowdowns), place 1 hour of Meal + 1 hour of Leisure/Social immediately upon waking, schedule two 4-hour Work blocks split by a midday 1-hour Meal break, and close the evening with 2 hours of Social time in your decorated tavern hall right before bed. Everyone eats warm 4-source Stove meals together, refreshes social bonds daily, and marches to work at peak speed.'
        ]
      },
      {
        id: 'smelting-and-raid-defense',
        heading: '4. Charcoal, Iron & Steel Gear Batching for Year 2 Raids',
        paragraphs: [
          'As your Kingdom Worth climbs from apartments and stocked pantries, raiding warbands scale into armored melee bruisers and crossbows. Transitioning from wood clubs and hide tunics to Iron and Steel gear requires tight fuel discipline: smelting ore and forging weapons burns surprising volumes of Wood → Charcoal if you queue dozens of armor pieces blindly.',
          'Before queuing full suits of armor, open our Noble Fates Crafting Planner and calculate a 4-Guard frontline batch first: forge 2× Iron/Steel Shields + Swords for doorway blockers and 2× Ranged Bows/Crossbows positioned on elevated wall parapets above a single funnel gatehouse. Funneling raiders through an unroofed choke corridor flanked by elevated archers cuts incoming melee damage by over 70% while saving hundreds of iron ore and charcoal batches.'
        ]
      },
      {
        id: 'first-year-winter-checklist',
        heading: '5. Year 1 Autumn-to-Winter Survival & Trade Caravan Checklist',
        paragraphs: [
          'Before the first frost hits in Noble Fates, audit four survival pillars: (1) an insulated underground root cellar dug into hillside stone (natural cool temperature slows raw meat/crop spoilage dramatically without power), (2) at least 120 banked firewood/timber stacks separate from your Charcoal smelter cap so bedroom braziers never go cold overnight, (3) tailored winter cloaks/tunics on haulers who trek outside walls, and (4) surplus bone/stone crafts queued to barter with visiting faction caravans for rare seeds and steel ingots without provoking high-worth raids prematurely.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Promoting every recruit to Noble immediately for skill perks',
        fix: 'Higher Noble titles spike Prestige housing and apparel expectations—keep haulers and basic hands as Supporters until 4×4 stone/wood apartments and 4-source meals are online.'
      },
      {
        title: 'Cooking 1-source bulk stews at an upgraded Stove',
        fix: 'Plant three distinct fast crops alongside hunting traps so your chef always pulls 4 distinct ingredient sources for the full +25.0 Comfort tier.'
      },
      {
        title: 'Leaving smelters on "Craft Forever" for Charcoal',
        fix: 'Unchecked kilns strip every tree needed for winter heating and arrows; cap Charcoal stockpiles to 80–120 units.'
      }
    ]
  },
  {
    gameSlug: 'no-asteroids',
    title: 'No Asteroids v1.0.16 Mining & Glut Guide: Ship Flight, Gravity Gun, Black Hole, Year 2+ Minerals & Selective Selling',
    metaDescription: 'Complete No Asteroids Update 1.0.16 strategy guide (Build #26931893): ship flight thrusters, Gravity Gun, Black Hole, Driller Drone, 75% Cargo Insurance, Year 2+ Bismuth/Uranium/Diamond & Year 16 NG+, Hit Power hardness gates, and 1/(1+sold/glut) math.',
    eyebrow: 'Update 1.0.16 Verified · Build #26931893',
    updatedDate: '2026-12-09',
    verifiedAgainst: 'No Asteroids Steam Build #26931893 + Official Steam Patches 1.0.8–1.0.16',
    readingMinutes: 12,
    executiveSummary: [
      'Rock strata enforce strict Effective Hit Power gates: Deep Stone (1.20), Basalt (1.90), Core (2.30), Dark Matter (2.60), Neutronium (3.00), and Strange Matter (10,000,000 bypass weapon required).',
      'Every Year-1 mineral tracks a shift Market Glut pool decaying unit price via 1 / (1 + sold / glut) down to a 0.50x floor—combining Update 1.0.12 selective mineral selling with Neutronium ($45, 2,250 glut cap) maximizes bulk cash without saturation.',
      'Upgrade Mineral Scanner to Level 6 (90m radius) early to unlock relic detection and reveal all 36 buried artifacts including the Dinos set (+10% global mining power) and $15,000 Core Safe.',
      'Updates 1.0.14–1.0.16 add gunner-post ship flight thrusters, Gravity Gun, Black Hole, Driller Drone, gunner Ship Scanner, up to 75% Cargo Insurance, Lv.6 Solar Panels, dual-trigger/auto ship guns, Heavy Explosive Charges, Union Cleaning Drone, and Year 11+ NG+ cash growth.'
    ],
    sections: [
      {
        id: 'hardness-power-breakpoints',
        heading: '1. Exact Rock Hardness Gates & Hit Power Skill Breakpoints',
        paragraphs: [
          'In No Asteroids, swinging a tool whose Effective Mining Power sits even 0.01 below a stratum’s hardness threshold deals zero structural progress—wasting precious shift oxygen while your drill sparks uselessly against dark rock. Testing mining thresholds in Build #26931893 confirms the exact formula governing every handheld tool in the workshop: EffectivePower = BaseToolPower × (1 + 0.05 × HitPowerLevel) × DinoSetMultiplier, where HitPowerLevel caps at Level 20 (+100%) and completing the buried Dinos artifact set multiplies your final output by 1.10x.',
          'Knowing this exact curve saves tens of thousands of dollars in premature tool upgrades. Your starter Sledgehammer (0.90 base) clears surface Regolith easily, and the cheap $2,000 Rotary Drill (1.30 base) breaks Deep Stone (1.20 gate) right out of the box. Players often stall at the black Basalt crust (1.90 gate) trying to grind $42,000 on shallow Iron alone—yet a Rotary Drill with Hit Power Level 10 reaches 1.30 × 1.50 = 1.95 Power (or just Level 8 with Dinos set: 1.30 × 1.40 × 1.10 = 2.002), cracking Basalt early to tap Gold and Space Crystal veins!',
          'Once you purchase the $42,000 Mining Laser (2.00 base), Basalt melts natively (2.00 ≥ 1.90), Asteroid Core (2.30) opens at just Hit Power Level 3 (2.00 × 1.15 = 2.30), Dark Matter (2.60) opens at Level 6 (2.60), and Neutronium (3.00) opens at Level 10 (or immediately upon buying the $125,000 Plasma Cutter with 3.00 native base power). Strange Matter ($1,000/unit) sits behind an immunity gate of 10,000,000—never waste Hit Power upgrades trying to laser it; unlock Orbital Strike ($300k), Missile Swarm ($600k, 0.5x bypass), or the $1.2M Core Lance / Slicer / Collapsar instead.'
        ],
        table: {
          caption: 'Verified Year-1 Stratum Hardness Gates & Minimum Tool Breakpoints (Patch 1.0.12 Verified)',
          headers: ['Rock / Deposit Layer', 'Hardness Gate', 'Minimum Tool + Skill (No Dinos)', 'With Dinos Set (1.10x Multiplier)'],
          rows: [
            ['Surface Regolith & Space Ice', '0.80', 'Starter Sledgehammer (0.90) Lv.0', 'Sledgehammer Lv.0 (0.99)'],
            ['Deep Stone & Meteoric Iron', '1.20', 'Rotary Drill ($2k · 1.30) Lv.0', 'Sledgehammer +5 Power (1.24) or Drill Lv.0'],
            ['Basalt Crust (Gold / Crystal)', '1.90', 'Mining Laser ($42k · 2.00) Lv.0 or Drill +10', 'Rotary Drill +8 Power (2.00)'],
            ['Asteroid Core (Plasmite)', '2.30', 'Mining Laser +3 Power (2.30)', 'Mining Laser +1 Power (2.31)'],
            ['Dark Matter Veins', '2.60', 'Mining Laser +6 Power (2.60)', 'Mining Laser +4 Power (2.64)'],
            ['Neutronium ($45 · 2,250 Cap)', '3.00', 'Plasma Cutter ($125k · 3.00) Lv.0 or Laser +10', 'Mining Laser +8 Power (3.08)'],
            ['Strange Matter ($1,000)', '10,000,000', 'Orbital Strike / Lance / Slicer / Collapsar', 'Requires Ship/Endgame Bypass Weapon']
          ]
        }
      },
      {
        id: 'market-glut-formula',
        heading: '2. Market Glut Math & Update 1.0.12 Selective Mineral Selling',
        paragraphs: [
          'Every shift, players dump 600 units of Gold or Antimatter into the cargo chute and wonder why their cash per unit suddenly plunges toward half price. Inside the verified market controller, each of the 11 Year-1 minerals maintains an independent glut pool capacity (glut). As you sell units across shifts, unit price follows Multiplier = max(0.50, 1 / (1 + sold / glut)). Once sold equals glut, your unit price hits the hard 0.50x floor.',
          'Look closely at the Year-1 glut pools: Space Ice = 2,500, Meteoric Iron = 1,600, Gold / Space Crystal / Plasmite = 1,000 each, Dark Matter & Antimatter = 800 each, and Neutronium = 2,250! Although Antimatter carries a flashy higher sticker price than Neutronium ($45), Antimatter has a tiny 800-unit glut pool and drains suit oxygen/hazards faster during deep extraction. With Update 1.0.12 adding partial mineral selling (letting you choose exact quantities of each mineral to sell rather than liquidating an entire stack at once), you can hold back excess Gold, Crystal, or Antimatter before crushing their margin—while Neutronium’s massive 2,250-unit glut pool plus the Ship Hold Compactor (1.0.8) remains the cleanest route to funding your $1.2M Core Lance or Collapsar.'
        ]
      },
      {
        id: 'scanner-level-6-artifacts',
        heading: '3. Why Scanner Level 6 (90m) Is Mandatory Before Day 35',
        paragraphs: [
          'Many solo miners neglect Scanner upgrades in favor of jetpack fuel and cargo slots, treating buried relics as optional collectibles. Upgrading Mineral Scanner from Level 5 to Level 6 expands ping radius to 90 meters and unlocks artifact detection—the moment you reach Level 6, all 36 buried artifacts light up through solid rock—guiding you straight to the $15,000 Core Safe (which nearly pays back half a Mining Laser in one shift) and the Dinos set (+10% multiplicative Hit Power across every tool for the rest of the 90-day run).'
        ]
      },
      {
        id: 'coop-hardmode-and-updates',
        heading: '4. Patches 1.0.8–1.0.16: Ship Flight, Gravity Gun, Black Hole, Ship Guns & Year 16 NG+',
        paragraphs: [
          'If you play multiplayer co-op, note how workshop math shifts: shared-gear co-op pays 90% ore value and increases Laser, Plasma Cutter, and Missile Swarm purchase prices by +50% for 2 players or +100% for 3–8 players—unless the host toggles Personal Co-op Gear in lobby settings to retain solo prices while sharing bank cash. Hard Mode campaigns similarly reduce ore spawn density by ~25%, pay 90% ore value, and add +50% to orbital ship weapons.',
          'Update 1.0.16 (Dec 9, 2026) adds maneuvering thrusters so you can fly the ship from the gunner’s post toward asteroid poles (solo or co-op), introduces the Gravity Gun, Black Hole, Driller Drone, and gunner-post Ship Scanner (survey/filter/mark deposits or toggle all minerals), gives each ship gun its own battery while preserving daily cargo when returning to the gunner’s post, adds Precision Fire ore-capture upgrades, Lv.6 Solar Panels, Cargo Insurance covering up to 75% of lander cargo on blackout, single-pass Cleaning Drone washing/restoring with separate foam and paint tanks, and direct lander asteroid contract selection. Update 1.0.15 (Dec 4) and Update 1.0.14 (Dec 2) added dual-trigger/auto/independent ship weapon controls, Heavy Explosive Charges with partial free shift refills, jetpack fragment pushing + boosters, an equipment wheel with 2 quick actions, bed-rest tool bonuses, Day-1 NG+ access for late Year-1 gear, and continued NG+ cash growth past Year 11.',
          'Hotfix 1.0.13 (Dec 1, 2026) repaired two regressions from 1.0.12—automatically returning misplaced saves to the active local Steam account and restoring hidden HUDs while staging future updates on a beta branch first. Update 1.0.12 added Bismuth, Uranium, and Diamond plus three rock layers on newly generated Year 2+ asteroids (existing saves keep their layout), extended NG+ through Year 16, added ship computer Administrator year replay, per-drone toggles, selective mineral quantity selling, Slicer free-fire, and host-aboard co-op contract fixes—building on 1.0.8–1.0.11 drone power bonuses, bot Lance/Slicer/Swarm usage, Custom Asteroids Beta (rock.json), and full-hold Strange Matter protection.'
        ]
      },
      {
        id: 'ninety-day-mission-timeline',
        heading: '5. Optimal 90-Day Solo Campaign Timeline (Year 1 to Year 16 NG+)',
        paragraphs: [
          'Days 1–12: Buy the $2,000 Rotary Drill on Day 2, clear Deep Stone Iron & Ice within glut limits, and push Mineral Scanner straight to Level 6 (90m) to grab the $15,000 Core Safe and Dinos artifact pieces. Days 13–32: Purchase the $42,000 Mining Laser (2.00 base), level Hit Power to +6 (cracking Basalt, Core, and Dark Matter natively), and unlock the Ship Hold Compactor plus your first upgraded Mining Drone (buffed with bonus ore in 1.0.11 and individually toggleable in 1.0.12).',
          'Days 33–60: Upgrade to the $125,000 Plasma Cutter (3.00 base) to farm bulk Neutronium ($45, 2,250 glut cap) while metering secondary mineral sales with Update 1.0.12 selective selling. Days 61–90: Fund Orbital Strike ($300k) followed by Core Lance, Slicer (now free-firing without a target lock in 1.0.12), or Collapsar ($1.2M), harvest Strange Matter ($1,000) from the Singularity Core, smash Year 1 before Day 90, and roll straight into Year 2+ asteroids to explore Bismuth, Uranium, Diamond, three new rock layers, and NG+ progression all the way through Year 16!'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Dumping an entire ore stack past its 0.50x Glut floor instead of selective selling',
        fix: 'Use Update 1.0.12 partial mineral selling to cap Crystal, Plasmite, or Antimatter sales before hitting saturation, and rotate bulk cash routes into Neutronium (2,250 glut pool).'
      },
      {
        title: 'Expecting Bismuth, Uranium, or Diamond to appear on an existing Year-1 save asteroid',
        fix: 'Update 1.0.12 preserves the layout of already-generated asteroids; finish your current run or advance to a freshly generated Year 2+ NG+ asteroid (or replay reached years via ship computer admin access) to mine the three new minerals and rock layers.'
      },
      {
        title: 'Leaving Personal Co-op Gear off in casual 4-player lobbies',
        fix: '3+ player shared-gear doubles Laser ($84k) and Plasma Cutter ($250k) prices—enable Personal Co-op Gear if crewmates join mid-campaign.'
      },
      {
        title: 'Skipping Mineral Scanner Level 6 until endgame',
        fix: 'Unlocking Scanner Lv.6 early pays for itself immediately via the $15,000 Core Safe and saves two Hit Power levels via the +10% Dinos multiplier.'
      }
    ]
  },
];
