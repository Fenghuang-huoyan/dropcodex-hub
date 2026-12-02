import type { GameGuide } from './types';

export const guidesPart1B: GameGuide[] = [
  {
    gameSlug: 'below-the-stone',
    title: 'Below the Stone Delver Progression Guide: Coal-to-Ingot Ratios, Biome Extraction & Boss Loadouts',
    metaDescription: 'Master Below the Stone progression: exact furnace coal-to-ore smelting budgets, Copper-to-Mithril pickaxe tier skips, inventory extraction discipline, and potion alchemy loadouts.',
    eyebrow: 'Steam Early Access · Dwarven Extraction & Smelting Math',
    updatedDate: '2026-11-30',
    verifiedAgainst: 'Below the Stone Early Access Crafting & Biome Progression Tables',
    readingMinutes: 10,
    executiveSummary: [
      'Death inside a cavern run forfeits every unbanked item in your backpack—extract at the Drilling Pod the moment you finish the Coal + Ore quota for your next pickaxe tier rather than greeding extra rooms.',
      'Coal is the true hidden bottleneck of Dwarven metallurgy: mid-and-late ingots require escalating Coal ratios per bar, meaning returning with 40 Iron/Mithril ore and zero Coal stalls your Kingdom bank completely.',
      'Upgrade your Pickaxe and Chestplate before forging full matching armor sets; Pickaxe tier dictates mining swing speed (your best combat escape tool) while Chestplate delivers the highest armor-per-ingot return.',
      'Never drop into Biome 2 or Boss hunts without a dedicated belt row of Healing Brews, Speed Tonics, and light torches—visibility and kiting speed prevent 90% of corner-trap wipes.'
    ],
    sections: [
      {
        id: 'extraction-risk-discipline',
        heading: '1. The Extraction Economy: Banking Ingots vs. Greed Wipes',
        paragraphs: [
          'Below the Stone blends procedural cave mining with unforgiving extraction-roguelike stakes: anything locked inside your Kingdom Vault between expeditions is permanent forever, whereas every single ore chunk, rare gem, mushroom, and spare armor piece carried on your dwarf vanishes if you die underground. Most frustrated players lose three hours of progress not to bosses, but to "just one more vein" syndrome—wandering into a dark fungal chamber at 35% HP with 36 unsmelted Iron Ore already sitting in their pack.',
          'Treat every expedition down the Drilling Pod as a targeted shopping mission generated from our Below the Stone Crafting Planner. Before descending, pick one concrete milestone—for example, "1× Bronze Pickaxe + 1× Bronze Chestplate"—note the exact raw Copper, Tin, and Coal totals required, and commit to calling extraction the instant those stacks hit completion. Short 9-minute surgical dives build an unbreakable Kingdom Vault stash twice as fast as risky 30-minute marathon clears.',
          'Always keep an emergency "Backup Dive Kit" stored in a separate vault tab inside the Kingdom hub: one previous-tier Pickaxe, one previous-tier Sword or Crossbow, and one spare Torch stack. If a catastrophic ambush claims your primary loadout, having a pre-forged Tier N-1 kit ready lets you drop straight back into mid-tier strata instead of punching rocks with starter copper gear.'
        ],
        bullets: [
          'Pre-dive rule: Set 1 single craft target in the calculator and memorize the exact Ore + Coal exit count.',
          'Vault insurance: Never descend wearing your sole copy of an upgraded Pickaxe without banking 12 spare ingots + Coal for a replacement.',
          'Inventory slot value: Toss low-tier cobble and duplicate common fungi first; prioritize Coal, current-tier Ore, and Alchemy reagents.'
        ]
      },
      {
        id: 'coal-and-smelting-ladder',
        heading: '2. Furnace Metallurgy: Managing the Coal Bottleneck From Copper to Mithril',
        paragraphs: [
          'New delvers instinctively ignore black Coal seams once they spot shiny Tin, Silver, Gold, or Mithril veins gleaming in cavern walls. Five minutes later back at the Kingdom smeltery, they discover twenty stacks of raw high-grade ore sitting uselessly in chests because every bar smelted—and every alloy combined—burns steady stacks of Coal.',
          'Across the core progression ladder (Copper → Tin/Bronze → Iron → Steel/Gold → Mithril), both ore hardness and furnace fuel consumption climb steeply. Bronze alloys require pairing Copper + Tin inputs alongside Coal; Steel and Mithril tiers compound fuel demand across multi-bar recipes where a single breastplate + greaves + pickaxe upgrade easily consumes 45 to 80+ units of Coal alongside raw ore.',
          'Adopt the 1:1.5 Coal Parity Habit on every run: for every two stacks of metallic ore in your pack, dedicate at least one full slot to Coal before triggering extraction. Because Coal veins spawn abundantly along safer upper-and-mid cavern corridors, topping off your Coal quota during the final 90 seconds around the extraction zone is virtually risk-free.'
        ],
        table: {
          caption: 'Dwarven Metallurgy Progression & Upgrade Priority Ladder',
          headers: ['Material Tier', 'Primary Cave Stratum', 'First Craft Priority', 'Smelting & Fuel Discipline'],
          rows: [
            ['Copper Tier', 'Shallow Caverns (Layer 1)', 'Copper Pickaxe → Sword', '1:1 starter smelt; farm 20+ extra Coal early'],
            ['Bronze Alloy', 'Copper + Tin Seams', 'Bronze Pickaxe → Chestplate', 'Keep Copper & Tin mined in matching 1:1 pairs'],
            ['Iron Tier', 'Deep Caverns & Ruins', 'Iron Pickaxe → Shield/Crossbow', 'High Coal burn; bank 1 spare Iron Pickaxe in Vault'],
            ['Gold & Alchemy', 'Crystal / Fungal Pockets', 'Enchanting & Potion Flasks', 'High gold value; prioritize safe extraction immediately'],
            ['Mithril Tier', 'Hazardous Deep Biomes', 'Mithril Pickaxe → Full Boss Kit', 'Maximum Coal per bar; pre-stock fuel before hunting']
          ]
        }
      },
      {
        id: 'combat-and-biome-hazards',
        heading: '3. Underground Combat Positioning, Light Control & Ranged Kiting',
        paragraphs: [
          'Melee trading blow-for-blow in Below the Stone drains food and healing potions at an unsustainable rate because cave spiders, slimes, undead skeletons, and fungal spore-shooters attack in overlapping packs inside cramped tunnels. Notice how dark, unlit cavern corners conceal ambush spawns until enemies are already inside lunge distance.',
          'Carry a dedicated stack of Torches on a thumb hotkey and drop one at every tunnel T-junction. Not only do torches expose ranged projectile enemies before they fire, they also mark your cleanest retreat path back toward the extraction beacon when swarms aggro. Pair a fast melee weapon (for knocking back solitary rushers) with a Crossbow or ranged firearm to pick off explosive or poison-spitting enemies across chasm gaps without spending a single point of armor durability.'
        ]
      },
      {
        id: 'alchemy-and-boss-prep',
        heading: '4. Alchemy Herbs & Pre-Boss Consumable Checklist',
        paragraphs: [
          'Glowing cave flora and slime gels are far more valuable in an Alchemy station than sold raw for pocket coins. Brewing burst Healing Potions and Movement Speed tonics transforms chaotic cavern boss arenas into predictable kite loops: +Speed lets your dwarf outwalk radial slam telegraphs without wasting stamina dodges, while instant heal flasks recover mistakes mid-phase where slow food regeneration would get interrupted.',
          'Before activating any boss altar or descending into a quest dungeon contract, empty every mining junk slot from your bag—bring only your combat weapons, one emergency Pickaxe (to dig through collapsed rubble blocks), two stacks of Torches, and maximum Potion stacks.'
        ]
      },
      {
        id: 'five-dive-starter-roadmap',
        heading: '5. Five-Dive Starter Roadmap to Unstoppable Mid-Game Momentum',
        paragraphs: [
          'Dive 1: Mine 18 Copper + 20 Coal near spawn, extract immediately, and forge a Copper Pickaxe plus basic weapon. Dive 2: Push into Tin pockets, extract with equal Copper/Tin + 25 Coal, and skip partial Copper armor straight into a Bronze Pickaxe and Bronze Chestplate. Dive 3: Dedicate one clean run to banking a backup Bronze Pickaxe plus cavern herbs for your first potion batch. Dive 4: Breach Iron strata using your Bronze Pickaxe, mine strictly enough Iron + Coal for your Iron Pickaxe, and extract without fighting elite rooms. Dive 5: Return with Iron Pickaxe speed to farm full Iron combat gear and boss consumables safely.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Crafting full Boots, Helmet, and Gloves before upgrading your Pickaxe',
        fix: 'Always forge the next-tier Pickaxe first—breaking walls in half the swings both doubles ore/min and lets you tunnel away from lethal swarms.'
      },
      {
        title: 'Dumping Coal stacks on the floor to carry extra raw Gold or Iron',
        fix: 'Raw ore cannot become gear without furnace Coal; keep at least one full Coal stack on every deep extraction.'
      },
      {
        title: 'Fighting elite rooms with a full backpack of unbanked ore',
        fix: 'Bank your haul first, then return with an empty pack for combat contracts so a bad dodge costs zero hours of mining.'
      }
    ]
  },
  {
    gameSlug: 'warota',
    title: 'Warota Complete Strategy Guide: All 26 Job Hats, Dual-Hat Mastery, Boss Trophies & Concert Defense',
    metaDescription: 'Definitive Warota guide extracted from Unity 6000.2.15f1 Build #25823390: unlock all 26 Job Class Hats, Mana Silk & Boss trophy routes, Village Chief dual-hat mastery, and Elemental Cannon raids.',
    eyebrow: 'Unity 6000.2 Build #25823390 · Client Parameter Extract',
    updatedDate: '2026-11-30',
    verifiedAgainst: 'Unpacked item_param, chara_param, work_param & ability_param (Build #25823390)',
    readingMinutes: 11,
    executiveSummary: [
      'All 26 craftable Job Class Hats (IDs 700001–700026) require 1× Mana Silk (ID 10150) as their base thread; Tier 2 and Tier 3 combat hats are unlocked by specific Boss weapon trophies.',
      'Rank up your innate Village Chief Mastery (ability_param) early to unlock Move Home, villager expeditions, and the capstone perk "Lets villagers wear a second Hat" for 24/7 work + raid synergy.',
      'Elemental Cannons (Fire 26240, Ice 26241, Wind 26242, Thunder 26243) will NOT fire unless manned by a villager wearing a Mage-line Hat (Apprentice, Sorcerer, Wizard, or Sage).',
      'Follow the exact client HP curve for Bosses: Pigmalion (6,000 HP) → Allie (8,500 HP) → Necro-Loner (12,000 HP) → Crimson Rabbit Elite (10,000 HP) → Hellberos (38,000 HP).'
    ],
    sections: [
      {
        id: 'hat-economy-and-mana-silk',
        heading: '1. How the 26-Hat Class System & Mana Silk Economy Work',
        paragraphs: [
          'In Warota: I Live Next to The Demon King’s Castle LOL, neither you nor your recruited villagers are locked into permanent RPG classes. Instead, equipping any of the 26 craftable Job Hats in client table item_param (IDs 700001 through 700026) immediately grants that job’s active skills, AI settlement work routines (work_param), and Mastery EXP track. Furthermore, leveling a hat’s Mastery permanently unlocks cross-class passive stat bonuses inside ability_param that stay active even after you switch hats!',
          'Inspecting the binary recipe tuples in item_param reveals one universal rule across the entire game: every single craftable Job Hat—from a humble Lumberjack’s Hat (700001) all the way up to the endgame Brave Sphere (700015)—consumes exactly 1× Mana Silk (ID 10150) alongside job-specific materials. Early players often burn their first ten Mana Silk crafting random duplicate fighter caps, leaving zero thread for Farmer, Miner, Chef, and Blacksmith hats that automate raw resource income.',
          'Spend your first 8 Mana Silk strictly on colony infrastructure: 2× Lumberjack’s Hat (1 Mana Silk + 1 Dirty Cloth each), 2× Farmer’s Hat (1 Mana Silk + 10 Wild Grass + 1 Stone Hoe each), 2× Miner’s Hat (1 Mana Silk + 1 Rusty Scrap Iron each), 1× Carpenter’s Hat (1 Mana Silk + 1 Dirty Cloth + 1 Wood), and 1× Blacksmith’s Hat (1 Mana Silk + 1 Rage Scale + 1 Iron Ingot + 1 Cloth). Once those eight villagers feed Timber, Crops, and Iron Ingots into shared Storage Boxes (21400) automatically, your settlement prints materials while you hunt Bosses.'
        ]
      },
      {
        id: 'boss-trophy-hat-ladder',
        heading: '2. Exact Boss HP Curve & Trophy-Gated Hat Unlocks (chara_param)',
        paragraphs: [
          'Wandering into the wrong regional Boss arena out of order leads to instant party wipes because Warota’s Early Access Bosses jump from 6,000 HP to 38,000 HP across neighboring zones. Client table chara_param and item_param map out the exact intended Boss trophy chain—each defeated general drops a signature relic weapon forged directly at your Anvil (21020) into Tier 2 and Tier 3 combat hats.',
          'Start with Pigmalion — The King Pig (boss001a: 6,000 HP, 25 ATK, 0 MAG, 20 DEF). Bring two villagers in Warrior’s Helms (700012) and claim King Pig’s Cleaver to forge the Knight’s Helm (700013)—giving your party a true high-defense shield tank. Next, challenge Allie — Hell General (boss003a: 8,500 HP, 35 ATK, 0 MAG, 20 DEF); because Allie deals pure physical damage (0 MAG), your new Knight villager tanks her cleanly, rewarding Allie’s Gloves to unlock both Wizard’s Hat (700021) and Martial Artist’s Hat (700011).',
          'Third, take your Knight + Wizard squad against Necro-Loner — The Necromancer (boss002a & spectral phase boss002a_ghost: 12,000 HP, 25 ATK, 35 MAG, 20 DEF). His Necromancer’s Staff unlocks Cleric’s Hat (700023), adding sustained AoE party healing AND the Priest settlement job that converts captured/visiting NPCs into permanent villagers! Only after gearing a full Knight + Wizard + Cleric team, cooking Cauldron buff meals, and stacking Goddess Statue blessings should you challenge the massive stat wall Hellberos — Hellhound (boss004a: 38,000 HP, 55 ATK, 55 MAG, 35 DEF) for Hellberos’s Sparks → Ranger’s Hat (700025).'
        ],
        table: {
          caption: 'Client-Extracted Boss Stats & Job Hat Trophy Unlocks (Build #25823390)',
          headers: ['Boss / Elite (Client ID)', 'HP / ATK / MAG / DEF', 'Trophy Relic Dropped', 'Job Class Hat(s) Unlocked'],
          rows: [
            ['Pigmalion (boss001a)', '6,000 HP / 25 / 0 / 20', "King Pig's Cleaver", "Knight's Helm (700013) + 500 EXP Rematch"],
            ['Allie — Hell General (boss003a)', '8,500 HP / 35 / 0 / 20', "Allie's Gloves", "Wizard's Hat (700021) & Martial Artist (700011)"],
            ['Crimson Rabbit (enemy011b_named)', '10,000 HP / 40 / 40 / 30', 'High-Grade Beast Mats', 'Warning: Field rabbit hits harder than Allie!'],
            ['Necro-Loner (boss002a)', '12,000 HP / 25 / 35 / 20', "Necromancer's Staff", "Cleric's Hat (700023) — Healing & Priest Convert"],
            ['Hellberos (boss004a)', '38,000 HP / 55 / 55 / 35', "Hellberos's Sparks", "Ranger's Hat (700025) — Endgame Ranged"],
            ['Windanel & Albida (005a / 006a)', 'Chapter Bosses', 'Naginata / Albida Gun', 'Heavy Helm (700014), Sage (700022), Brave Sphere (700015)']
          ]
        }
      },
      {
        id: 'dual-hat-mastery-and-hat-case',
        heading: '3. Village Chief Dual-Hat Mastery & Hat Case Automation',
        paragraphs: [
          'The single strongest quality-of-life and combat spike hidden inside ability_param is the player’s innate Village Chief Mastery track. As you expand village facilities, house residents, and complete chief duties, Village Chief Mastery grants global party/villager stat auras, unlocks Move Home building relocation, enables autonomous villager resource expeditions, and culminates in the passive perk: "Lets villagers wear a second Hat."',
          'Dual-hatting solves the core colony tension between economy and defense. Before unlocking the second hat slot, a villager wearing a Farmer’s Hat (700002) is helpless when Demon King raiders breach your gates, forcing frantic menu swapping. With two hat slots unlocked—paired with a crafted Hat Case (ID 900074: 4× Fine Wooden Plank + 1× Iron Ingot + 1× Iron Key)—every villager simultaneously runs daytime Scarecrow (21300) farming or Furnace (21010) smelting AND switches seamlessly into Knight, Wizard, or Cleric combat roles the second raid sirens blare!'
        ]
      },
      {
        id: 'demon-king-live-concert-defense',
        heading: '4. Surviving "Demon King Live" Concert Raids & Elemental Cannon Rules',
        paragraphs: [
          'Living next door to the Demon King’s castle means periodic "Demon King Live" (_live raider waves in chara_param) loud concert assaults aimed at smashing your settlement core. Wood fences crumble fast against mid-game concert waves; upgrade your outer perimeter choke to stackable Iron Fences (ID 20004: 1× Iron Ingot each) arranged in a funnel U-shape in front of elevated turret platforms.',
          'Pay strict attention to turret crew requirements extracted from work_param: conventional Cannons (ID 26230: 2× Fine Wood + 5× Iron Ingot + 1× Black Gunpowder) require Gunpowder ammo in nearby storage, whereas Elemental Cannons—Fire (26240), Ice (26241), Wind (26242), and Thunder (26243, built from 5× Amoradite + 1× Lightning Core)—consume zero gunpowder but ONLY operate when crewed by a villager wearing an Apprentice (700019), Sorcerer (700020), Wizard (700021), or Sage (700022) hat! Pairing 2× Thunder Element Cannons (AoE stun) with 2× Apprentice/Wizard villagers locks down entire concert waves inside your Iron Fence killbox.'
        ]
      },
      {
        id: 'goddess-statue-blessings',
        heading: '5. Best Goddess Statue Blessings to Prioritize (protectionskill_param)',
        paragraphs: [
          'Across the 44 extracted Goddess Statue Blessings in protectionskill_param, resist dumping points into tiny flat resistance nodes early. Prioritize Godspeed Dance (evasion window & movement responsiveness), Hunter’s Gaze (critical & ranged tracking), and gathering yield blessings first—evasion frames keep you alive against Hellberos’s 55 ATK / 55 MAG hybrid combos far better than flat +3 defense.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Placing Elemental Cannons without Mage-hatted villagers',
        fix: 'Fire, Ice, Wind, and Thunder Element Cannons sit completely idle unless a villager wears Apprentice, Sorcerer, Wizard, or Sage headgear.'
      },
      {
        title: 'Attacking the field Crimson Rabbit at low level',
        fix: 'Despite looking like starter wildlife, enemy011b_named has 10,000 HP and 40 ATK/40 MAG—clear Pigmalion and Allie first!'
      },
      {
        title: 'Manually swapping hats on 15 villagers one by one',
        fix: 'Craft a Hat Case (900074) as soon as you smelt Fine Wooden Planks + Iron Ingots to centralize settlement hat management.'
      }
    ]
  },
  {
    gameSlug: 'queens-domain',
    title: "Queen's Domain Progression Guide: Weapon Evolution XP Math, Duck Shop Priority & Safe Treasure Selling",
    metaDescription: "Master Queen's Domain (Build #24491318 extract): weapon mastery XP evolution branches, Silver/Golden/Mech Duck shop coin priorities, safe treasure selling, and all 26 secret weapon codes.",
    eyebrow: 'Build #24491318 Verified · King’s Field-Like Action RPG',
    updatedDate: '2026-11-30',
    verifiedAgainst: "Queen's Domain Demo Client Assets & Shop/Evolution Tables (Build #24491318)",
    readingMinutes: 10,
    executiveSummary: [
      'Weapons evolve through combat XP rather than blacksmith ore grinding—stick to 1 primary melee blade + 1 backup damage-type weapon so Weapon XP never splits across five half-leveled swords.',
      'All high-value appraisal treasures (Gold Fish 22c, Stake of Wodaso 20c, ornamental goblets) are 100% safe to liquidate for Coins with zero hidden quest-item traps.',
      'Spend your first 44 Coins at Silver Duck on Brutal Amulet (24c, +25% Power) + Warding Amulet (20c, +25% Damage Reduction)—a permanent 1.67x effective combat trade swing!',
      'Save Golden Duck & Mech Duck budgets for the Lantern (22c, 900 hands-free light), Trident Key - Amethyst (15c), and Vampiric Scimitar (42c) or Plasma Sword (35c).'
    ],
    sections: [
      {
        id: 'weapon-evolution-xp',
        heading: '1. How Weapon Evolution XP Works & Avoiding Split-Mastery Traps',
        paragraphs: [
          "Inspired by classic dark-fantasy first-person dungeon crawlers, Queen's Domain replaces random loot treadmill spam with deliberate Weapon Evolution trees extracted in Build #24491318. Every enemy felled awards Weapon XP directly to the active weapon delivering the killing blow; once that weapon hits its evolution XP cap, you unlock stronger evolved forms with superior base Power, reach, or elemental/lifesteal properties.",
          'The biggest trap in the opening three hours is swapping to every shiny floor weapon you pick up for ten kills apiece. Spreading 1,200 Weapon XP across four starter blades leaves every single one stuck at Tier 1 base stats right when dungeon guardians double their armor and HP. Instead, funnel 80%+ of early dungeon kills into one versatile primary melee weapon until it hits its first evolution breakpoint, keeping only one secondary blunt/pierce backup for armored constructs or skeletons.',
          'Use our Queen’s Domain Weapon XP & Coin Calculator to check exact kill counts remaining to your next evolution tier before backtracking to rest shrines. Farming six extra corridor enemies along an already-cleared shortcut to trigger an evolution right before a boss door routinely cuts boss kill time by a third.'
        ]
      },
      {
        id: 'duck-shop-coin-priority',
        heading: '2. Silver, Golden & Mech Duck Figurine Shops: Exact 44-Coin Opener',
        paragraphs: [
          'Coins are finite across each dungeon wing unless you grind rare drops, making Duck Shop order of operations critical. Auditing the extracted shop inventories across Silver Duck, Golden Duck, and Mech Duck figurines shows two accessories standing head and shoulders above every early weapon purchase: the Brutal Amulet (24 Coins at Silver Duck, granting +25% attack Power) and the Warding Amulet (20 Coins at Silver Duck, granting +25% incoming Damage Reduction).',
          'Do the combat math on those 44 Coins: dealing 1.25x damage while taking 0.75x damage improves your HP-traded combat efficiency by 1.25 ÷ 0.75 = 1.667x (+66.7% dueling power) across EVERY weapon you wield for the entire run! Buying a 35-Coin shop sword first while naked on amulets leaves you taking full unmitigated hits in tight corridors.',
          'Once Brutal + Warding Amulets (44c total) are locked in, route your next 37 Coins at Golden Duck into the Lantern (22c, projecting a 900-unit light radius without occupying your off-hand!) and the Trident Key - Amethyst (15c) to open locked treasure vaults that immediately refund more Coins than the key cost. Afterward, save 35c–42c for either the Mech Duck’s Plasma Sword (Power 14) or Golden Duck’s Vampiric Scimitar (42c, built-in melee Life Steal that stretches healing flasks across marathon exploration loops).'
        ],
        table: {
          caption: 'Extracted Duck Figurine Shop Tier List & Purchase Order (Build #24491318)',
          headers: ['Purchase Priority', 'Shop Item & Figurine Vendor', 'Exact Cost', 'Extracted Stat / Exploration Impact'],
          rows: [
            ['#1 Mandatory', 'Brutal Amulet (Silver Duck)', '24 Coins', '+25% Global Attack Power across all weapons'],
            ['#2 Mandatory', 'Warding Amulet (Silver Duck)', '20 Coins', '+25% Global Damage Reduction (stacks w/ armor)'],
            ['#3 Exploration', 'Lantern (Golden Duck)', '22 Coins', '900 Light Radius — frees off-hand from torches'],
            ['#4 Vault Access', 'Trident Key - Amethyst (Golden Duck)', '15 Coins', 'Unlocks high-yield Amethyst treasure rooms'],
            ['#5 Sustain Blade', 'Vampiric Scimitar (Golden Duck)', '42 Coins', 'Life Steal on hit — best sustained dungeon clearer'],
            ['#6 Burst Blade', 'Plasma Sword (Mech Duck)', '35 Coins', '14 Base Power energy blade for armored targets']
          ]
        }
      },
      {
        id: 'safe-treasure-liquidation',
        heading: '3. Can You Sell Gold Fish & Stakes of Wodaso Safely? (Zero Quest Traps)',
        paragraphs: [
          'Veteran Souls-like and King’s Field players naturally hoard weird named valuables—like Gold Fish (22 Coins) or Stake of Wodaso (20 Coins)—fearing an obscure late-game NPC will ask for three Gold Fish to unlock a true ending. Cross-checking the item flags in Build #24491318 confirms that pure merchant valuables carry zero quest-consumption scripts: their sole mechanical purpose is funding Duck Figurine shops!',
          'Liquidating just 2× Gold Fish (44c) pays for your entire Brutal + Warding Amulet combo on the spot. Never leave 80 Coins of sellable treasures gathering dust in your inventory while exploring dark abyss ledges without the 22-Coin Lantern.'
        ]
      },
      {
        id: 'stamina-spacing-and-secret-walls',
        heading: '4. First-Person Turn-Rate Spacing, Traps & Illusory Wall Checks',
        paragraphs: [
          'Combat in Queen’s Domain rewards deliberate circle-strafing and swing-timer discipline over frantic button mashing. Heavy dungeon guardians have slow horizontal torso turn rates once they commit to an overhead cleave: bait the windup at the edge of weapon reach, strafe 70 degrees toward their off-hand hip, land two charged strikes into their flank, and reset before stamina empties.',
          'While exploring vertical shaft rooms and crypt corridors, inspect discolored masonry seams and dead-end alcoves beside wall sconces—secret doors and shortcut lifts frequently loop directly back to central save shrines, cutting corpse-run/backtrack distance by five minutes.'
        ]
      },
      {
        id: 'secret-weapon-codes-usage',
        heading: '5. Using the 26 Extracted Secret Weapon Codes Responsibly',
        paragraphs: [
          'Build #24491318 includes 26 developer/secret weapon unlock codes indexed in full on our Queen’s Domain Overview & Database tabs. If you want an authentic first blind playthrough, clear the core boss path using natural Weapon Evolution XP + Vampiric Scimitar first, then experiment with the 26 secret codes on a second save slot to test wild novelty builds and speedrun routing.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Buying a 35c–42c shop sword before Brutal + Warding Amulets',
        fix: 'Lock in the 44c Silver Duck amulet pair first (+25% Power & +25% DR) so every starter and evolved weapon scales immediately.'
      },
      {
        title: 'Hoarding Gold Fish (22c) and Stakes of Wodaso (20c) out of quest paranoia',
        fix: 'Treasure-class items have zero quest lockouts—convert them straight into Lantern and Trident Key upgrades.'
      },
      {
        title: 'Splitting kills evenly across 5+ un-evolved melee weapons',
        fix: 'Funnel kills into one primary weapon until its evolution threshold triggers.'
      }
    ]
  },
  {
    gameSlug: 'enshrouded',
    title: 'Enshrouded 1.0 Patch #2 (v1.0.2.2) Guide: Blast Furnace Celestium Ratios, Flame Lv.11 & 100/1000 Stack QoL',
    metaDescription: 'Complete Enshrouded v1.0.2.2 (Patch #2 + Hotfix #6) strategy guide: 20:40 Blast Furnace Steel/Gold/Celestium batch math, Flame Altar Lv.1–11 progression, Patch 1.0.2.0 stack buffs, and Ghost Glider routing.',
    eyebrow: '1.0 Patch #2 · Hotfix #6 (v1.0.2.2) Verified',
    updatedDate: '2026-12-02',
    verifiedAgainst: 'Enshrouded 1.0 Patch #2 (v1.0.2.0) & Hotfix #6 (v1.0.2.2 · Build 1313305) + 2027 Roadmap',
    readingMinutes: 11,
    executiveSummary: [
      'Strengthening the Flame Altar (Levels 1–11) is your true progression spine: Flame Lv.10 (Crown of Sorrow + 60 Sparks + 16 Survivors) unlocks Cinder’s Cradle, while Lv.11 hits +10 all attributes and 15m Shroud timer.',
      'Blast Furnace alloys run on a clean 20 Ore + 40 Coal → 20 Bars batch ratio for Iron, Steel, Silver, Gold, and v1.0 Celestium Bars—run dual Blast Furnaces beside Magic Chests to halve wait times.',
      'Patch #2 (v1.0.2.0–1.0.2.2) boosts food ingredient stacks from 20 → 100, terrain materials to 1,000, and grenades to 100, lets Basalt count as generic stone, and lets Placeable Gem Forges pull Archaic Essence from Magic Chests.',
      'Pair Ghost Glider (250% range) + Updraft with pocket Fast-Travel Flame Altars parked outside Coal, Gold, and Celestium veins to skip 70% of deadly Shroud valley timer drain.'
    ],
    sections: [
      {
        id: 'flame-altar-progression-spine',
        heading: '1. Why Flame Altar Strengthening Always Beats Lateral Gear Grinding',
        paragraphs: [
          'Enshrouded structures all of Embervale around deadly red vs. blue Shroud fog boundaries. Stepping into red "Deadly Shroud" drains your survival timer in seconds regardless of how much food, health regeneration, or legendary armor you wear—because Shroud Passage access is strictly gated by your base’s Strengthen the Flame level.',
          'Players frequently burn six hours in Revelwood or Nomad Highlands crafting complete matching sets of mid-tier armor for all three class archetypes, only to replace every piece twenty minutes after upgrading their Flame Altar and opening the next biome’s chests! Follow the Golden Altar Rule: check the exact Spark, Resin, Ore, and Fell Boss Head ingredients for your next Flame Strengthening level first, rush that upgrade to unlock global attribute bonuses + safe Shroud passage, and immediately tap the next biome’s Ancient Spire fast-travel tower.',
          'Keep at least two Flame Altar slots permanently unanchored as "Pocket Teleport Beacons." Whenever you reach a deep Iron mine, Coal quarry, or boss arena entrance with low durability and a full backpack, drop a temporary Level 1 Altar on safe ground outside the Shroud boundary, warp home to repair/bank/rest, warp right back, and extinguish the temporary altar once the vein is stripped.'
        ]
      },
      {
        id: 'blast-furnace-and-charcoal-math',
        heading: '2. Smelter & Blast Furnace Math: Eliminating Charcoal & Ore Bottlenecks',
        paragraphs: [
          'As your Survivor workshop advances from simple Copper bars in the Kiln/Forge up to Bronze (Copper + Tin), Iron, and late-game Blast Furnace alloys, wood logs → Dirt + Wood Logs → Charcoal becomes the silent choke point of every settlement—especially on 2–6 player co-op servers where Warriors, Rangers, and Battle Mages all pull from the same ingot chests.',
          'A single Charcoal Kiln feeding a single Smelter/Blast Furnace creates a 45-minute real-time queue whenever you queue 40+ Bronze or Iron/Steel bars for armor sets, Lockpicks, Grappling Hook upgrades, and eternal spells. Instead, build a dedicated Industrial Annex with 3× Charcoal Kilns flanking 2× Smelters / Blast Furnaces and 1× Magic Chest (blue/purple tier) positioned in the center so craftstations pull Charcoal and Flux automatically without manual hauling.',
          'Use our Enshrouded Crafting & Blast Furnace Planner before every mining run to compute the exact Wood Log, Dirt, Coal, Tin, Copper, and Iron stack totals for your entire squad batch in one trip—preventing the classic mistake of returning from Kindlewastes with 120 ore and realizing you are 180 Charcoal short.'
        ],
        table: {
          caption: 'Embervale to Cinder’s Cradle Metallurgy Roadmap (1.0 Patch #2 · v1.0.2.2 Verified)',
          headers: ['Biome Region', 'Flame / Spire Gate', 'Key Workshop / Smelting Bottleneck', 'Top Mobility / Patch #2 Unlock'],
          rows: [
            ['Springlands', 'Flame Lv.1–2 · Spire', 'Wood Logs + Dirt → Charcoal Kiln + Salt', 'Grappling Hook + Magic Chests (100 Food Stack!)'],
            ['Revelwood', 'Flame Lv.3 · Spire', 'Copper Ore + Flax → Linen/Fabric', 'Advanced Glider + Carpenter & Loom Stations'],
            ['Nomad Highlands', 'Flame Lv.4–5 · Spire', 'Tin + Copper (Bronze Alloy) & Ammonia Gland', 'Extraordinary Glider + Tanning Station Leather'],
            ['Kindlewastes', 'Flame Lv.5–6 · Spire', 'Iron Ore + Saffron + Lapislazuli + Sulfur', 'Ghost Glider (250% Range!) + Laboratory Nitrate'],
            ['Albaneve Summits', 'Flame Lv.6–8 · Spire', 'Coal + Blast Furnace (20 Ore + 40 Coal) & Silver', 'Blast Furnace Bellows + Gem of Necromancy (1.0.2.0)'],
            ['Veilwater & Cinder’s Cradle', 'Flame Lv.9–11 Endgame', 'Gold + Celestium Bars + Basalt (1,000 Stack)', 'Celestium Pickaxe (Lv.45) + Vorgoth Lv.11 Max']
          ]
        }
      },
      {
        id: 'glider-updraft-and-mobility',
        heading: '3. Mobility Dominance: Ghost Glider + Updraft Skill Tree Synergy',
        paragraphs: [
          'Regardless of whether you main two-handed melee, bow crit Ranger, or wand/staff Mage, investing skill points into the green/blue inner mobility nodes—specifically Double Jump, Updraft (mid-air mana boost while gliding), and Grappling Hook Pull—transforms exploration speed across Embervale.',
          'Pair Updraft + 1 Mana Ring/Food with fast-traveling to any conquered Ancient Spire roof: launch off the spire balcony, trigger Updraft mid-glide to gain altitude, and soar clear over deadly Shroud ravines straight onto high plateau mines in Kindlewastes or Albaneve Summits without touching a single ground monster!'
        ]
      },
      {
        id: 'rested-buff-and-food-slots',
        heading: '4. Maximizing the Comfort Rested Buff & 3-Slot Food Synergies',
        paragraphs: [
          'Stamina bar length and stamina regeneration in Enshrouded come overwhelmingly from your Home Comfort "Rested" buff duration and your three active food stomach slots—not raw armor defense. Note how Comfort calculates inside your Flame Altar zone: only the single highest Comfort item within each furniture category (Bed, Chair, Table, Bathroom/Sink, Lighting, Trophy, Carpet, Fireplace) counts toward your total Comfort rank! Placing ten identical wooden chairs adds zero extra Comfort—craft one highest-tier piece per furniture category instead to push your Rested buff past 45–60+ minutes.',
          'Fill your three food slots strictly by combat role: Warriors run Meat (Constitution HP) + Endurance Fruit/Veg (Stamina regen) + Melee Damage Dish; Mages run Intelligence/Magic Crit Dish + Mana Regen Drink + Constitution Meat so one boss cleave never one-shots low-armor robes.'
        ]
      },
      {
        id: 'magic-chest-logistics',
        heading: '5. Magic Chest Logistics, Patch #2 QoL (v1.0.2.2) & 2027 Roadmap',
        paragraphs: [
          'Never store Coal, Ingots, Twigs, Linen, or Shroud Spores inside plain brown storage chests past Hour 3. Upgrade your resource chests to blue/purple Magic Chests immediately: every survivor workstation—and as of Patch #2 (v1.0.2.0), Placeable Gem Forges pulling Archaic Essence—reads ingredients straight out of Magic Chests automatically across your Flame Altar perimeter.',
          'Patch #2 (v1.0.2.0) and client Hotfix #6 (v1.0.2.2, Build 1313305) dramatically reduce chest clutter: food ingredients now stack to 100 (up from 20), grenades stack to 100, and all terrain materials stack uniformly to 1,000, while volcanic Basalt now counts as generic stone in crafting recipes and Lupa’s Scalper crafts at the Huntress. Combat tweaks remove life/mana/stamina leech triggers from Radiant Aura, Counterstrike, and Retaliate, tune Blizzard tick rate and Pillar of Flames burn DoT, and add 4 new Scavenger variants (including 2 mini-bosses) plus fishing-exclusive weapons with an accessibility QTE timer toggle. Finally, PC players can copy/move character and world saves between Steam Cloud and local folders in-menu, convert creator-approved Shared Adventures into personal saves, and look ahead to Keen Games’ 6-million-player 2027 Roadmap featuring player-created adventures, cosmetic packs like Winter Hearth, and new biome expansions.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Placing 10 duplicate chairs or beds expecting higher Comfort levels',
        fix: 'Comfort only counts the single highest-tier item per furniture category—craft one each of Bed, Table, Chair, Tub/Sink, Rug, and Hearth.'
      },
      {
        title: 'Running back and forth to deep Tin/Iron/Coal mines on foot',
        fix: 'Park a temporary Flame Altar right outside the mine entrance (outside Shroud) to warp full ore loads home in 5 seconds.'
      },
      {
        title: 'Bottlenecking 4 players behind a single Charcoal Kiln & Smelter',
        fix: 'Build 3 Kilns + 2 Smelters/Blast Furnaces linked to Magic Chests as soon as you enter Nomad Highlands.'
      }
    ]
  },
];
