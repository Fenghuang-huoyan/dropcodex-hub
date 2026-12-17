import type { TopicGuide } from './types';

export const dungeonboundTopics: TopicGuide[] = [
  {
    gameSlug: 'dungeonbound',
    topicSlug: 'tier-list',
    targetQuery: 'dungeonbound tier list',
    evidenceSource: "US Google Autocomplete Top-4 ('dungeonbound tier list') & 'best characters'",
    title: 'Dungeonbound Tier List (v1.0.22) — Best Heroes, Hidden Characters & S-Tier Items',
    h1: 'Dungeonbound Hero & Item Tier List (Verified v1.0.22 Meta)',
    metaDescription:
      'Complete Dungeonbound v1.0.22 tier list ranking every starter and secret hero (including how to unlock The Kidd and Jerry), plus S-Tier Mega Forge lead weapons and multicast triggers.',
    updatedDate: '2026-12-10',
    verifiedAgainst: 'Build #26936414 + Patch v1.0.22 (items.json & in-game unlock milestones)',
    quickAnswerTitle: 'S-Tier Meta Snapshot — Who Climbs Past Act 3 Most Reliably?',
    quickAnswerSummary:
      'In Dungeonbound v1.0.22, turn-1 Sweep Speed and Armor/Sustain consistency dictate Act 3+ survival. Paladin/Knight Smite & Thorns archetypes sit solidly in S-Tier for effortless clears, while unlocked specialists like The Kidd dominate high-roll crit/economy runs once you master Mega Forge lead-slot ordering.',
    quickAnswerBullets: [
      'S-Tier Heroes (Highest Win Consistency): Paladin (Smite + Armor sustain) & Knight (Heavy Block / Thorns / Squire’s Shortsword scaling).',
      'A-Tier Heroes (Explosive Ceiling): Mage (Mana-Multicast Echo Chime chains), Alchemist (potion-weapon fusion specialist), & Secret Jester The Kidd (Hex rupture + Deck of Cards).',
      'B-Tier / High-Skill Heroes: Thief / Archer & Secret Rival Jerry (unlocked after defeating 25 Jerry encounters; require tighter Act 1–2 armor/economy discipline).',
    ],
    cheatSheetHeading: 'Dungeonbound Character Tier List & Exact Secret Hero Unlock Conditions',
    cheatSheetColumns: ['Hero / Class', 'Tier & Best Archetype', 'How to Unlock / Core Strength'],
    cheatSheetRows: [
      {
        item: 'Paladin',
        locationOrCombo: 'S-Tier · Smite + Radiant Sustain',
        effectOrRequirement: 'Starter / Early Roster · Forgiving Act 1 defense that scales Squire’s Shortsword & Smite procs into Act 3.',
      },
      {
        item: 'Knight',
        locationOrCombo: 'S-Tier · Thorns & Heavy Block Wall',
        effectOrRequirement: 'Starter Roster · Converts stacked flat Armor into lethal reflected damage against rapid-hitting bosses.',
      },
      {
        item: 'Mage',
        locationOrCombo: 'A-Tier · Multicast & Burn/Shock Loops',
        effectOrRequirement: 'Core Roster · Snowballs violently once high-speed triggers sit at index #1 of your inventory sweep lap.',
      },
      {
        item: 'Alchemist',
        locationOrCombo: 'A-Tier · Potion-Weapon Fusion & Toxic Scaling',
        effectOrRequirement: 'Core Roster · Stacks dual on-hit statuses at 1.25x FUSE_FACTOR for rapid Poison/Burn melts.',
      },
      {
        item: 'The Kidd (Secret Jester Hero)',
        locationOrCombo: 'A-Tier · Hex Rupture & Multi-Status Burst',
        effectOrRequirement: 'Unlock: Inflict 6 distinct status effects in 1 battle (v1.0.22) · Starts with Deck of Cards; Hex ruptures when enemy HP <= Hex stacks.',
      },
      {
        item: 'Jerry (Secret Rival Hero)',
        locationOrCombo: 'B+ Tier · Rival Specialist & High-Roll Synergy',
        effectOrRequirement: 'Unlock: Defeat 25 Jerry rival encounters on PvE climbs (v1.0.14+) · High ceiling once early Block merges stabilize.',
      },
      {
        item: 'Thief / Rogue',
        locationOrCombo: 'B-Tier · Bleed, Poison & Gold Economy',
        effectOrRequirement: 'Unlock Sanguine Rapier (500 total enemy kills) first so Vampiric Bleed lifesteal carries Act 2–3.',
      },
    ],
    sections: [
      {
        id: 'why-speed-and-lead-slot-define-tiers',
        heading: '1. Why Speed & Mega Forge Lead Slot Matter More Than Raw Attack',
        paragraphs: [
          'Unlike static autobattlers where every item fires on independent cooldown timers, Dungeonbound resolves combat as a sequential sweep lap around your inventory grid, while Dungeonbound fusion rules apply a strict 100% Lead Slot + 75% Secondary Slot stat merge rule (FUSE_BONUS_SHARE = 0.75) and keeps active triggers preferentially from the largest lead piece.',
          'That means an S-Tier hero or S-Tier item is whichever setup lets you (a) win turn-1 initiative via high Speed, and (b) place a 3-to-4-item Mega Forged weapon in the very first sweep tile so it activates earliest on every lap.',
        ],
      },
      {
        id: 's-tier-items-to-never-pass',
        heading: '2. S-Tier Items & Triggers to Instant-Pick in v1.0.22',
        paragraphs: [
          'Across all classes, four item families consistently outperform their shop cost in Build #26936414:',
        ],
        bullets: [
          "Squire's Shortsword + Echo Chime: Even after post-launch balance tuning, pairing Smite scaling with multicast Echo Chime triggers melts elite health bars.",
          'Sanguine Rapier (500 Kills Quest Unlock): Premier Vampiric Bleed + lifesteal anchor (`Butcher` milestone in `in-game unlock milestones`) that makes duelist boards unkillable.',
          'Pumpkin Head & Demon Knight Burn Pieces: Passive Burn ticks bypass flat enemy block and shred high-HP Act 3 bosses while you turtle.',
          'High-Speed Boots / Initiative Charms: Raising your board speed threshold prevents enemy stun/debuff laps from firing first.',
        ],
      },
      {
        id: 'unlocking-hidden-heroes-and-weapons',
        heading: '3. Unlocking Secret Heroes (The Kidd & Jerry) and 9 Hidden Quest Weapons',
        paragraphs: [
          'Extracted client file game/data/in-game unlock milestones defines exact permanent unlock triggers: inflict 6 different status effects in a single battle (e.g., Poison + Burn + Bleed + Freeze + Vulnerable + Stun/Blind via status gems) to unlock jester hero The Kidd (v1.0.22, starting with Deck of Cards and Hex rupture), and defeat 25 Jerry rival encounters across PvE climbs to unlock Jerry. Meanwhile, key hidden weapons unlock permanently via cumulative milestones: Sanguine Rapier (500 kills), Bear Claw (2,000 kills), Galeforce Trident (10 boss kills), Emberbreaker (fuse 15 items), and Storm Sabre (curse 15 items). Test any 100% Lead + 75% Trail merge in our Mega Forge Fusion Simulator!',
        ],
      },
    ],
    faqs: [
      {
        question: 'Who is the best beginner character in Dungeonbound?',
        answer:
          'Knight and Paladin are the strongest, most consistent heroes for clearing Act 3 consistently because early Armor, Block, and Smite sustain forgive bad shop RNG in Acts 1 and 2.',
      },
      {
        question: 'How does Mega Forge decide which active ability survives a fusion?',
        answer:
          'Core stats (HP, Attack, Armor, Speed, Crit) combine at 100% Lead + 75% Secondary share, while active abilities do not infinitely stack—the forge prioritizes triggers from the largest/lead slot item (up to 2 triggers). Always put your desired trigger weapon in Lead Slot A.',
      },
      {
        question: 'How do you unlock The Kidd and Jerry in Dungeonbound?',
        answer:
          'To unlock The Kidd (Patch v1.0.22), inflict 6 distinct status effects on an enemy within a single battle using multi-status weapons or socket gems (Fire Opal, Jade, Bloodstone). To unlock Jerry (v1.0.14+), defeat 25 Jerry rival encounters during PvE climbs.',
      },
    ],
  },
  {
    gameSlug: 'dungeonbound',
    topicSlug: 'best-builds',
    targetQuery: 'dungeonbound best build',
    evidenceSource: "US Google Autocomplete Top-9 ('dungeonbound best build')",
    title: "Dungeonbound Best Builds Guide — Smite Shortsword, Vampiric Bleed & Thorns Grid Layouts",
    h1: "4 Best Builds in Dungeonbound (v1.0.22 Grid Sweep & Mega Forge Blueprints)",
    metaDescription:
      "Master the 4 highest-win-rate Dungeonbound builds: Squire's Shortsword Smite Multicast, Vampiric Bleed & Rupture, Thorns Heavy Block, and Demon Knight Burn—with exact Sweep Grid placement rules.",
    updatedDate: '2026-12-10',
    verifiedAgainst: 'Build #26936414 + Patch v1.0.22 (Patch v1.0.22 Reference)',
    quickAnswerTitle: 'Golden Rule of Every Winning Dungeonbound Build',
    quickAnswerSummary:
      'Combat triggers sequentially around your inventory sweep path. Always place your #1 Mega-Forged carry weapon or Speed/Multicast primer on the FIRST tile of the sweep lap, and NEVER drop your desired active trigger into Slot B during fusion if Slot A is larger!',
    quickAnswerBullets: [
      "1. Squire's Shortsword + Smite + Echo Chime: Best all-around burst build for fast Act 3 boss kills.",
      '2. Vampiric Bleed & Sanguine Rapier: Best scaling DoT + lifesteal sustain build against massive HP pools.',
      '3. Thorns + Heavy Block Fortress: Best safe AFK climb build—stack [4/6/8] defense set breakpoints and let bosses kill themselves.',
      '4. Demon Knight Burn / Incremental Multicast: Best magic/status cascade build using Pumpkin Head & rapid mana triggers.',
    ],
    cheatSheetHeading: 'Top 4 Meta Builds — Core Items, Set Breakpoints & Lead Forge Slot',
    cheatSheetColumns: ['Build Archetype', 'Must-Buy Core Items', 'Mega Forge & Grid Sweep Priority'],
    cheatSheetRows: [
      {
        item: "1. Squire's Shortsword Smite",
        locationOrCombo: "Squire's Shortsword + Echo Chime + Smite Tomes",
        effectOrRequirement: 'Keep Shortsword trigger as Lead Slot A; place Echo Chime immediately feeding it at the start of the sweep lap.',
      },
      {
        item: '2. Vampiric Bleed & Rupture',
        locationOrCombo: 'Sanguine Rapier + Rupture Daggers + Speed Gear',
        effectOrRequirement: 'Fuse flat Speed + Crit sub-items into Rapier (75% stat transfer) so Bleed stacks apply before enemy turn 1.',
      },
      {
        item: '3. Thorns & Heavy Block Tank',
        locationOrCombo: 'Tower Shields + Spiked Plate + [6/8] Armor Set',
        effectOrRequirement: 'Put Block/Armor generators on tiles 1–2 of the sweep path so shields are up before fast enemies strike.',
      },
      {
        item: '4. Demon Knight Burn / Mage Cascade',
        locationOrCombo: 'Pumpkin Head + Cinder Blade / Mana Orbs',
        effectOrRequirement: 'Double-status synergies get a 1.25x effectiveness edge; chain low-cooldown triggers across adjacent sweep slots.',
      },
    ],
    sections: [
      {
        id: 'build-1-smite-shortsword',
        heading: "1. Squire's Shortsword + Smite Multicast Build (Fastest Act 3 Clears)",
        paragraphs: [
          "If you want explosive single-hit numbers without complicated early pivoting, start Paladin or Knight and lock onto Squire's Shortsword early. Its Smite synergy scales multiplicatively whenever you duplicate activations through multicast support pieces like Echo Chime.",
          'When visiting the Mega Forge, feed high-Attack and high-Speed donor weapons into the secondary slots (which transfer 75% of their raw stats under FUSE_BONUS_SHARE while preserving your primary trigger). Position the finished blade at the opening corner of your inventory sweep path so every lap opens with a massive Smite proc.',
        ],
      },
      {
        id: 'build-2-vampiric-bleed',
        heading: '2. Vampiric Bleed & Sanguine Rapier Build (Boss-Melting Sustain)',
        paragraphs: [
          'Flat weapon damage can stall out against heavily armored late-floor guardians, which is where Vampiric Bleed and Rupture shine. Because Bleed ticks bypass flat block and scale exponentially with application frequency, pairing Sanguine Rapier (or fast multi-hit daggers) with lifesteal converts your offense directly into healing.',
          'Prioritize Speed above all else in Act 2 shops: out-speeding the enemy ensures your first sweep lap stacks Bleed and tops up your HP buffer before incoming boss cleaves land.',
        ],
      },
      {
        id: 'build-3-thorns-block',
        heading: '3. Thorns & Heavy Block Build (Safest High-Win-Rate Climb)',
        paragraphs: [
          'When shop RNG denies you offensive weapons in Act 1, pivot immediately into Heavy Block + Thorns. Check set bonus rules [4/6/8] breakpoints in our Database—hitting the 6-piece armor/thorn threshold turns multi-hit enemies into free wins.',
          'Sweep order tip: never bury your main Block-generating shield at the tail end of your grid lap! Put your shield on Tile #1 so your Block barrier establishes at the start of combat rather than after you already ate unmitigated turn-1 hits.',
        ],
      },
      {
        id: 'mega-forge-mistakes',
        heading: '4. Three Mega Forge Mistakes That Ruin Winning Runs',
        paragraphs: [
          'Before merging 3 or 4 items in Act 3, verify these three extracted fusion rules rules (or simulate the exact merge in our Dungeonbound Calculator):',
        ],
        bullets: [
          'Mistake #1 — Wrong Lead Slot Order: Swapping Slot A and Slot B wastes 25% of your best base stat stick! Always put the highest-stat/desired-trigger piece in Lead Slot A (100%) and smaller stat sticks in Slot B (75%).',
          'Mistake #2 — Overwriting Active Abilities: Remember active triggers do NOT stack endlessly; the forge keeps up to 2 triggers favoring the largest piece.',
          'Mistake #3 — Ruining Attack Clock Speed: Merged weapon cooldown follows max(1.0s, (A + B) / 2)—fusing a sluggish 3.2s hammer onto a crisp 1.0s rapier slows its cycle to 2.1s!',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where should I place my strongest weapon on the Dungeonbound grid?',
        answer:
          'At the very beginning of the inventory sweep path (unless an immediately preceding tile grants an instant damage/multicast buff to the next item), maximizing how early and how often it fires each fight.',
      },
      {
        question: 'Do all item abilities combine when you fuse 4 items in the Mega Forge?',
        answer:
          'No! Raw stats (HP, Attack, Armor, Speed, Crit) stack at 100% Lead + 75% Secondary, but only select active abilities (up to 2 triggers from the largest/lead item) carry over.',
      },
      {
        question: 'What is the easiest build to beat Act 3 for the first time?',
        answer:
          'Thorns + Heavy Block on Knight or Smite Squire’s Shortsword on Paladin offer the highest margin for error.',
      },
    ],
  },
  {
    gameSlug: 'dungeonbound',
    topicSlug: 'how-to-rotate-items',
    targetQuery: 'dungeon bound how to rotate items',
    evidenceSource: "US Google Autocomplete Top Gap ('dungeon bound how to rotate items', 'coop', 'how to play')",
    title: 'Dungeonbound How to Rotate Items, Grid Sweep Controls & Co-Op Forge Guide',
    h1: 'How to Rotate Items in Dungeonbound (Hotkey, Sweep Grid Math & 2–4P Co-Op Forge)',
    metaDescription:
      'Press R while dragging or hovering an item in Dungeonbound to rotate pieces 90°. Learn exact sweep-order grid placement tricks, adjacency aura alignment, and 2–4 player Co-Op Forge fusion rules.',
    updatedDate: '2026-12-11',
    verifiedAgainst: 'Build #26936414 + Patch v1.0.22 (Grid Controls, Sweep Clock & Co-Op Forge)',
    quickAnswerTitle: '3-Second Answer — Item Rotation Hotkey & Why Orientation Wins Fights',
    quickAnswerSummary:
      'Hold or hover over any weapon, shield, or relic on your Dungeonbound equipment board and press the R key on PC keyboard to rotate the piece 90 degrees clockwise. Proper rotation is not just for fitting awkward L-shaped or T-shaped items—it determines which tile your Sweep cursor hits first on Turn 1 and how many adjacent buff tiles touch your Lead Mega Forge weapon.',
    quickAnswerBullets: [
      'PC Rotation Hotkey: Grab (left-click hold) or hover over an inventory piece and press R to spin it 90° clockwise before dropping it into your grid.',
      'Turn-1 Sweep Timing Trick: Rotate long multi-cell weapons (like 6-cell Sanguine Rapier or 7-cell Bear Claw) so their earliest occupied cell lands on Row 1, Tile #1—firing your highest burst before enemies act.',
      '2–4 Player Co-Op & Co-Op Forge: Online Co-Op supports 2 to 4 players and unlocks the shared Co-Op Forge, where each teammate contributes 1 item to fuse a hybrid team-crafted powerhouse.',
    ],
    cheatSheetHeading: 'Dungeonbound Grid Controls, Sweep Placement & Co-Op Mechanics Cheat Sheet',
    cheatSheetColumns: ['Action / Mechanic', 'Control Input or Rule', 'Tactical Grid Optimization'],
    cheatSheetRows: [
      {
        item: 'Rotate Equipment Piece (90°)',
        locationOrCombo: 'Press R while holding or hovering item',
        effectOrRequirement: 'Cycles L-blocks, T-blocks, and 1×3/2×3 weapons through 4 orientations to eliminate dead 1×1 corner gaps.',
      },
      {
        item: 'Turn-1 Priority Slot (Tile #1)',
        locationOrCombo: 'Top-Left Start of Active Sweep Path',
        effectOrRequirement: 'Place your main Block shield or 100% Lead Mega Forge weapon here so protection/burst triggers at 0.0s.',
      },
      {
        item: 'Pre-Buff Adjacency Ordering',
        locationOrCombo: 'Buff Trinket on Tile N → Main Weapon on Tile N+1',
        effectOrRequirement: 'Rotate small 2–3 cell multicast/crit charms directly ahead of your primary blade in the sweep sequence.',
      },
      {
        item: 'Mega Forge Slot A vs. Slot B',
        locationOrCombo: '100% Lead Piece + 75% Secondary Stat Share',
        effectOrRequirement: 'Merged item inherits the physical grid footprint/triggers from your Lead/largest piece—plan space before fusing!',
      },
      {
        item: '2–4 Player Online Co-Op Forge',
        locationOrCombo: 'Shared Multiplayer Forge Event',
        effectOrRequirement: 'Each squadmate contributes an item to craft a combined hybrid piece blending stats and synergies across classes.',
      },
    ],
    sections: [
      {
        id: 'how-to-rotate-items-and-fix-grid-jams',
        heading: '1. How to Rotate Items (R Key) & Pack Odd-Shaped Relics Without Dead Cells',
        paragraphs: [
          'New Dungeonbound players frequently discard high-rarity 5-to-7 cell weapons (such as Bear Claw at 7 cells, Sanguine Rapier at 6 cells, or Galeforce Trident at 5 cells) because the default drop orientation collides with existing armor. Simply pick up or hover over the item with your cursor and tap R to rotate it 90 degrees at a time.',
          'Temporarily pull 1×1 potions or small 2-cell rings off to the staging tray first, rotate and anchor your largest 6–7 cell Mega Forge weapon along the outer border, and then tuck smaller charms back into the interior notches.',
        ],
      },
      {
        id: 'rotation-changes-turn-1-sweep-order',
        heading: '2. Why Rotating a Weapon Changes Your Turn-1 Combat Sweep Speed',
        paragraphs: [
          'Unlike static backpack puzzlers where all items fire on independent timers alone, Dungeonbound sweeps sequentially across your board layout. Rotating an L-shaped or rectangular weapon by 180° can shift its entry cell three or four slots earlier in your sweep lap—often the difference between raising Heavy Block / triggering Hex rupture before an Act 3 boss swings.',
          'Always test your post-rotation layout alongside our Dungeonbound Mega Forge Calculator: remember fused cooldown obeys max(1.0s, (A + B) / 2), so pairing crisp 1.0s–2.5s speed with Tile-#1 rotation maximizes cycles per fight.',
        ],
      },
      {
        id: 'dungeonbound-coop-forge-tips',
        heading: '3. 2–4 Player Co-Op Tips & How the Co-Op Forge Works',
        paragraphs: [
          'Dungeonbound supports 2-to-4 player online Co-Op alongside solo Ascension and Versus modes. In multiplayer runs, coordinate class roles early (for example, one Knight/Paladin stacking [6]-piece Armor/Thorns frontline durability while an Alchemist, Mage, or The Kidd stacks Multicast/Status burst).',
          'When your party reaches a Co-Op Forge node, every teammate can contribute an item into the shared anvil to forge a cross-class hybrid piece—letting a Paladin donate high base Attack/Smite scaling onto a Rogue or Mage speed base that solo shops rarely roll together.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What button rotates items in Dungeonbound?',
        answer:
          'Press R on your keyboard while holding (dragging) or hovering over an item piece to rotate it 90 degrees clockwise on your inventory board.',
      },
      {
        question: 'Does rotating an item change its stats or only its grid shape?',
        answer:
          'Base stats stay identical, but rotation changes which grid cells the item occupies—letting you align adjacency auras and move the item earlier in your combat sweep order.',
      },
      {
        question: 'How many players can play Dungeonbound Co-Op?',
        answer:
          'Dungeonbound supports 2 to 4 players in online Co-Op, featuring shared team encounters and the multiplayer Co-Op Forge where squadmates combine items together.',
      },
    ],
  },
  {
    gameSlug: 'dungeonbound',
    topicSlug: 'characters-unlock-and-mods',
    targetQuery: 'dungeon bound characters',
    evidenceSource: "US Google Autocomplete ('dungeon bound characters', 'best characters', 'dungeon bound mods')",
    title: 'Dungeonbound All Characters Unlock Guide (The Kidd & Jerry) + Steam Workshop Mods',
    h1: 'Dungeonbound All Characters, Secret Heroes & Steam Workshop Mods Guide (v1.0.22)',
    metaDescription:
      'How to unlock every character and secret hero in Dungeonbound v1.0.22 (The Kidd 6-status unlock, Jerry 25 rival kills, Alchemist), all 9 quest weapon milestones, and installing Steam Workshop mods.',
    updatedDate: '2026-12-11',
    verifiedAgainst: 'Build #26936414 + Patch v1.0.22 (in-game unlock milestones Hero Unlocks & Official Steam Workshop)',
    quickAnswerTitle: '30-Second Answer — Every Playable Character Unlock & How Mods Work',
    quickAnswerSummary:
      'Dungeonbound’s roster pairs core starter archetypes (Knight, Paladin, Mage, Thief/Archer, Alchemist) with two secret milestone heroes verified in Patch v1.0.22: unlock The Kidd (Secret Jester) by inflicting 6 different status effects in a single battle, and unlock Jerry (Secret Rival) by defeating 25 cumulative Jerry encounters across PvE climbs. Furthermore, Dungeonbound officially supports custom heroes, relics, and items via 1-click Steam Workshop subscriptions toggled inside the in-game Mods menu.',
    quickAnswerBullets: [
      'How to Unlock The Kidd (Secret Jester Hero): Inflict 6 unique status effects (e.g., Poison, Burn, Bleed, Frost, Stun, Hex/Shock) within 1 battle; starts with Deck of Cards and unlocks 8 Jester items + Hex rupture scaling.',
      'How to Unlock Jerry (Secret Rival Hero): Defeat Jerry 25 cumulative times across PvE climb rival floors (Patch v1.0.14+).',
      'Official Steam Workshop Mods Support: Subscribe to custom classes, relic packs, or QoL mods on the Dungeonbound Steam Workshop page, launch the game, and enable them inside the main-menu Mods panel.',
    ],
    cheatSheetHeading: 'Dungeonbound All Heroes, Secret Character Gates & Global Weapon Unlocks',
    cheatSheetColumns: ['Character / Global Unlock', 'Exact Unlock Requirement (in-game unlock milestones)', 'Signature Mechanic & Best Build Fit'],
    cheatSheetRows: [
      {
        item: 'Paladin & Knight (Core Frontline)',
        locationOrCombo: 'Available in Core Starter Roster',
        effectOrRequirement: 'S-Tier Act 3 consistency: Heavy Block shields on Tile #1 + Smite / [6]-piece Thorns scaling.',
      },
      {
        item: 'Mage & Alchemist (Spell / Potion)',
        locationOrCombo: 'Core / Progression Archetypes',
        effectOrRequirement: 'Multicast Echo Chime chains (Mage) & multi-debuff potion-weapon fusions (fastest class to unlock The Kidd!).',
      },
      {
        item: 'The Kidd (Secret Jester Hero)',
        locationOrCombo: 'Inflict 6 Different Statuses in 1 Single Battle',
        effectOrRequirement: 'Starts with Deck of Cards; introduces Hex status (instant rupture kill when enemy HP <= Hex stacks).',
      },
      {
        item: 'Jerry (Secret Rival Hero)',
        locationOrCombo: 'Defeat 25 Cumulative Jerry Floor Encounters',
        effectOrRequirement: 'High-skill rival kit rewarding aggressive Act 1–2 gold economy and fast 1.0s Lead weapon merges.',
      },
      {
        item: '9 Global Quest Weapons & Relics',
        locationOrCombo: '500/2k Kills · 10 Bosses · 15 Fuses/Curses · 500 Status · 50 Upgrades',
        effectOrRequirement: 'Permanently adds Sanguine Rapier, Bear Claw, Galeforce Trident, Storm Sabre, Venom Claw, Emberbreaker, Bedrock Axe, Hoardmaster Scepter & Prospector’s Kit.',
      },
      {
        item: 'Steam Workshop Custom Mods',
        locationOrCombo: 'Steam Workshop Subscribe → In-Game Mods Toggle',
        effectOrRequirement: 'Adds community-built characters, custom item sets, and modded Ascension challenges without manual file patching.',
      },
    ],
    sections: [
      {
        id: 'easiest-way-to-unlock-the-kidd-and-jerry',
        heading: '1. Fastest Setup to Unlock Secret Characters (The Kidd & Jerry)',
        paragraphs: [
          'Unlocking The Kidd trips up players who stack pure raw physical damage because battles end before six distinct debuffs land. Start a dedicated unlock run on Alchemist or Rogue/Mage and deliberately buy cheap 1-to-3 cell weapons/potions carrying different status tags—Poison, Burn, Bleed, Freeze/Chill, Stun/Shock, and Curse/Weakness—rather than fusing duplicates.',
          'Hold a tanky Act 2 elite or boss alive with Tile-#1 Block shields while your sweep loop applies all 6 unique status icons simultaneously. Once the battle finishes, The Kidd and his 8 Jester items unlock permanently. For Jerry, simply prioritize rival encounter nodes on every climb; cumulative wins track across both victories and failed Act 3 runs until you hit 25.',
        ],
      },
      {
        id: 'permanent-account-quest-weapons-for-every-character',
        heading: '2. Unlock All 9 Global Quest Weapons & Relics to Buff Every Character',
        paragraphs: [
          'Your chosen character is only half of your power ceiling—clearing all 9 account-wide item quests in in-game unlock milestones permanently injects S-Tier Lead Forge weapons and economy relics into every hero’s shop pool:',
        ],
        bullets: [
          'Combat & Status Milestones (4 Items): Kill 500 Enemies unlocks Sanguine Rapier (6-cell Vampiric/Arcane); Kill 2,000 Enemies unlocks Bear Claw (40 ATK Beast claw); Kill 10 Bosses unlocks Galeforce Trident; Inflict 500 Status Effects unlocks Venom Claw (45% 7x Poison).',
          'Forge, Upgrade & Altar Milestones (4 Items): Fuse 15 items unlocks Emberbreaker; Curse 15 items at Curse Altars unlocks Storm Sabre (+92 Dmg, 35% Stun); Upgrade any item to Lv.10 unlocks Bedrock Axe; Upgrade items 50 cumulative times unlocks Prospector’s Kit.',
          'Full Campaign Clear (1 Item): Clearing all 5 main dungeons unlocks Hoardmaster Scepter and opens Dungeon 6 (The Void Realm).',
        ],
      },
      {
        id: 'how-to-install-and-use-dungeonbound-mods',
        heading: '3. How to Install & Toggle Dungeonbound Mods (Official Steam Workshop)',
        paragraphs: [
          'Do not download shady third-party `.exe` mod installers or external trainers. Dungeonbound natively integrates Steam Workshop support for custom heroes, relics, and balance overhauls.',
          'Open Dungeonbound in your Steam Library, click the Workshop tab, and click Subscribe on any compatible v1.0.22 mod. After Steam finishes the background download, launch Dungeonbound, open the Mods menu from the title screen, toggle your subscribed mods ON, and restart/begin a fresh run (disable gameplay-altering mods when testing vanilla Co-Op lobbies unless all 2–4 squadmates share the same mod list).',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do you unlock The Kidd in Dungeonbound?',
        answer:
          'Apply 6 different status effects to enemies within a single battle (easiest by mixing Poison, Burn, Bleed, Frost, Stun, and Potion debuffs on Alchemist against a high-HP Act 2 boss).',
      },
      {
        question: 'Does Dungeonbound have official mod support?',
        answer:
          'Yes! Dungeonbound supports official Steam Workshop mods. Subscribe to mods on Steam Workshop and enable or disable them directly inside the in-game Mods menu.',
      },
      {
        question: 'Who is the best starter character for beginners in Dungeonbound?',
        answer:
          'Paladin and Knight are the strongest starter characters for consistent Act 3+ clears thanks to forgiving Armor, Heavy Block, Smite, and Thorns synergies.',
      },
    ],
  },
];
