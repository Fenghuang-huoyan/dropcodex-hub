import type { TopicGuide } from './types';

export const dungeonboundTopics: TopicGuide[] = [
  {
    gameSlug: 'dungeonbound',
    topicSlug: 'tier-list',
    targetQuery: 'dungeonbound tier list',
    evidenceSource: "US Google Autocomplete Top-4 ('dungeonbound tier list') & 'best characters'",
    title: 'Dungeonbound Tier List (v1.0.35) — Best Heroes, The Cleric, Returning Roster & S-Tier Items',
    h1: 'Dungeonbound Hero & Item Tier List (Patch v1.0.35 Meta)',
    metaDescription:
      'Dungeonbound Patch v1.0.35 tier list covering The Cleric, The Tamer, all 8 returning heroes (Pyrrha, Medea, Spartacus, Fujin, Nyx, Lilith, Sindri, Wildheart), The Kidd, Jerry, and top Mega Forge items.',
    updatedDate: '2026-12-27',
    verifiedAgainst: 'Patch v1.0.35 (Dec 26, 2026 — Co-op Incremental, The Cleric & 8 Returning Heroes)',
    quickAnswerTitle: 'Patch v1.0.35 Meta Snapshot — Longer Floor 5+ Fights Favor Sustain & Scaling',
    quickAnswerSummary:
      'Patch v1.0.35 raises Max HP per floor from Floor 5 onward so late-climb fights rarely end in two hits, tones down the strongest Bleed, Hex, and Regen sources, and gives every hero a unique passive and starting relic. Paladin, Knight, and the new Cleric anchor co-op and deep climbs, while restored set tags (Vampiric, Dragon, Undead, Metal, Wind, Haunted) reopen classic endgame builds.',
    quickAnswerBullets: [
      'S-Tier Heroes (Solo & Co-op): Paladin (Smite + Armor sustain), Knight (Heavy Block / Thorns), and The Cleric (v1.0.35 healer who shares 50% healing + Block with the most injured teammate in co-op, or converts stronger self-heals into Block solo).',
      'A-Tier Heroes (Scaling & Status): Mage (Multicast Echo Chime chains), Alchemist (potion-weapon fusions), The Tamer (v1.0.33 pet synergy), and The Kidd (Hex rupture + Deck of Cards, slightly trimmed in v1.0.35).',
      'Returning 8 Heroes (v1.0.35 Quest Unlocks): Pyrrha (Flame Knight), Medea (Stormcaller), Spartacus (Revenant), Fujin (Gale Dancer), Nyx (Enchanter), Lilith (Blood Countess), Sindri (Armored Dwarf), and Wildheart—all back with unique passives and starting relics.',
    ],
    cheatSheetHeading: 'Dungeonbound v1.0.35 Character Tier List & Unlock Conditions',
    cheatSheetColumns: ['Hero / Class', 'Tier & Best Archetype', 'How to Unlock / Core Strength'],
    cheatSheetRows: [
      {
        item: 'The Cleric (New in v1.0.35)',
        locationOrCombo: 'S-Tier (Co-op) / A+ (Solo) · Heal + Block',
        effectOrRequirement: 'Co-op: win a co-op battle · Solo: heal 1,000 HP with Regen in solo climbs · Brings 6 class items (2 co-op only).',
      },
      {
        item: 'Paladin',
        locationOrCombo: 'S-Tier · Smite + Armor Sustain',
        effectOrRequirement: 'Starter Roster · Forgiving Act 1 defense; note Divine Spark now spends half your Regen on each smite in v1.0.35.',
      },
      {
        item: 'Knight',
        locationOrCombo: 'S-Tier · Thorns & Heavy Block Wall',
        effectOrRequirement: 'Starter Roster · Benefits directly from Metal and Undead set bonuses returning in v1.0.35.',
      },
      {
        item: 'The Tamer (v1.0.33 / Incremental v1.0.35)',
        locationOrCombo: 'A-Tier · Pet Scaling & Incremental Carry',
        effectOrRequirement: 'Added with 35 Pets (6 via quests); unlocks first in the v1.0.35 Incremental quest chain starting from Rogue.',
      },
      {
        item: 'Mage & Alchemist',
        locationOrCombo: 'A-Tier · Multicast & Multi-Status Loops',
        effectOrRequirement: 'Core Roster · Longer Floor 5+ fights give Burn, Poison, and Echo Chime loops extra laps to snowball.',
      },
      {
        item: 'The Kidd (Secret Jester Hero)',
        locationOrCombo: 'A-Tier · Hex Rupture & Multi-Status Burst',
        effectOrRequirement: 'Unlock: inflict 6 distinct status effects in 1 battle · Starts with Deck of Cards; Hex ruptures when enemy HP <= Hex stacks.',
      },
      {
        item: '8 Returning Heroes (v1.0.35)',
        locationOrCombo: 'Quest Unlocks · Unique Passives & Relics',
        effectOrRequirement: 'Pyrrha, Medea, Spartacus, Fujin, Nyx, Lilith, Sindri, and Wildheart each have a quest (already-finished quests unlock them right away).',
      },
      {
        item: 'Jerry (Secret Rival Hero)',
        locationOrCombo: 'B+ Tier · Rival Specialist & Co-op Bot',
        effectOrRequirement: 'Unlock: defeat 25 Jerry rival encounters · Also fills empty slots in 2–4P Co-op Incremental and can be disabled in PvE Only climbs.',
      },
    ],
    sections: [
      {
        id: 'why-speed-and-lead-slot-define-tiers',
        heading: '1. Why Speed & Mega Forge Lead Slot Matter More Than Raw Attack',
        paragraphs: [
          'Unlike static autobattlers where every item fires on independent cooldown timers, Dungeonbound resolves combat as a sequential sweep lap around your inventory grid, while Dungeonbound fusion rules apply a strict 100% Lead Slot + 75% Secondary Slot stat merge rule and keep active triggers preferentially from the largest lead piece.',
          'That means an S-Tier hero or S-Tier item is whichever setup lets you (a) win turn-1 initiative via high Speed, and (b) place a 3-to-4-item Mega Forged weapon in the very first sweep tile so it activates earliest on every lap.',
        ],
      },
      {
        id: 's-tier-items-to-never-pass',
        heading: '2. S-Tier Items & Patch v1.0.35 Balance Notes',
        paragraphs: [
          'Patch v1.0.35 rebalanced late-floor burst by growing Max HP from Floor 5 onward, toning down the top Bleed, Hex, and Regen sources, making Divine Spark spend half your Regen on each smite, and keeping Slime Box copies at level 1. Even after those changes, four item groups stay high-priority picks:',
        ],
        bullets: [
          "Squire's Shortsword + Echo Chime: Pairing Smite scaling with multicast Echo Chime triggers still shreds elite HP bars; just watch Regen upkeep if you also run Divine Spark.",
          'Sanguine Rapier (500 Kills Quest Unlock): With the Vampiric item type and set bonus restored in v1.0.35, Sanguine Rapier once again anchors lifesteal duelist boards.',
          'Cleric Healing + Block Pieces (6 New Class Items): Two are co-op only and turn any 2–4 player party into a durable frontline during longer Floor 5–8 fights.',
          'High-Speed Boots & Wind Set Pieces: Wind returned with its set bonus in v1.0.35, helping your carry trigger before rival stun or debuff sweeps land.',
        ],
      },
      {
        id: 'unlocking-hidden-heroes-and-weapons',
        heading: '3. Unlocking The Cleric, 8 Returning Heroes, The Kidd & 9 Quest Weapons',
        paragraphs: [
          'In v1.0.35, unlock The Cleric by winning a co-op battle (for co-op) and healing 1,000 HP with Regen in solo climbs (for solo). Pyrrha, Medea, Spartacus, Fujin, Nyx, Lilith, Sindri, and Wildheart each unlock through their own quest, and any quest you already completed counts automatically. For secret heroes, inflict 6 different statuses in one battle for The Kidd and beat 25 Jerrys for Jerry. The 9 global quest weapons—including Sanguine Rapier (500 kills), Bear Claw (2,000 kills), Galeforce Trident (10 boss kills), Emberbreaker (15 fuses), and Storm Sabre (15 curses)—also count toward the 23 Steam achievements restored in v1.0.35.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Who is the best beginner character in Dungeonbound v1.0.35?',
        answer:
          'Knight and Paladin remain the safest solo picks thanks to Block, Armor, and Smite sustain, while The Cleric is an immediate staple for 2–4 player Co-op climbs once you win one co-op match.',
      },
      {
        question: 'How does Mega Forge decide which active ability survives a fusion?',
        answer:
          'Core stats (HP, Attack, Armor, Speed, Crit) combine at 100% Lead + 75% Secondary, while active triggers prioritize the Lead/largest slot (up to 2 triggers). Put the trigger you want to keep in Lead Slot A.',
      },
      {
        question: 'How do you unlock The Cleric, The Kidd, and Jerry in Dungeonbound?',
        answer:
          'Win a co-op battle for Co-op Cleric and heal 1,000 HP with Regen in solo climbs for Solo Cleric. Inflict 6 different statuses in one battle to unlock The Kidd, and defeat 25 Jerry rival encounters to unlock Jerry.',
      },
    ],
  },
  {
    gameSlug: 'dungeonbound',
    topicSlug: 'best-builds',
    targetQuery: 'dungeonbound best build',
    evidenceSource: "US Google Autocomplete Top-9 ('dungeonbound best build')",
    title: "Dungeonbound Best Builds Guide (v1.0.35) — Cleric Heal-Block, Vampiric Bleed, Smite & Thorns",
    h1: "4 Best Builds in Dungeonbound (v1.0.35 Grid Sweep & Mega Forge Blueprints)",
    metaDescription:
      "Top Dungeonbound v1.0.35 builds for longer Floor 5+ fights: Cleric Regen-to-Block, Squire's Shortsword Smite, restored Vampiric Bleed, and Metal/Undead Thorns Fortress—plus Mega Forge slot rules.",
    updatedDate: '2026-12-27',
    verifiedAgainst: 'Patch v1.0.35 (Dec 26, 2026 — 220 Start Gold, Floor 5+ HP Scaling & 6 Restored Sets)',
    quickAnswerTitle: 'Golden Rule of Every Winning Dungeonbound Build in v1.0.35',
    quickAnswerSummary:
      'Patch v1.0.35 starts climbs at 220 Gold, scales Max HP per floor from Floor 5 onward, and restores the Vampiric, Dragon, Undead, Metal, Wind, and Haunted set bonuses. Because fights now run past two attacks, reliable sustain and Tile #1 sweep placement beat glass-cannon cheese.',
    quickAnswerBullets: [
      "1. Squire's Shortsword + Smite + Echo Chime: Strong burst build; since Divine Spark now spends half your Regen per smite, pair it with steady Regen or Holy triggers.",
      '2. Restored Vampiric Bleed & Sanguine Rapier: Vampiric set bonuses are back in v1.0.35—great sustain against larger Floor 5–8 HP pools even after top Bleed sources were trimmed.',
      '3. Metal / Undead Thorns & Heavy Block Fortress: Both Metal and Undead tags returned with set bonuses; place your Block shield on Tile #1 and let bosses hit themselves.',
      '4. Cleric Regen-to-Block Support (Solo & Co-op): New in v1.0.35—shares 50% healing plus Block with the most hurt teammate in co-op, or stacks self-heal Block solo.',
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
          'When visiting the Mega Forge, feed high-Attack and high-Speed donor weapons into the secondary slots (which transfer 75% of their raw stats at the 75% secondary rate while preserving your primary trigger). Position the finished blade at the opening corner of your inventory sweep path so every lap opens with a massive Smite proc.',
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
          'Before merging 3 or 4 items in Act 3, check these three fusion slot rules (or simulate the exact merge in our Dungeonbound Calculator):',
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
    title: 'Dungeonbound How to Rotate Items, Grid Sweep Controls & Co-Op Incremental Guide (v1.0.35)',
    h1: 'How to Rotate Items in Dungeonbound (Hotkey, Sweep Grid & 2–4P Co-Op Incremental)',
    metaDescription:
      'Press R while dragging or hovering an item in Dungeonbound to rotate pieces 90°. Covers sweep-order grid placement, 2–4 player Co-Op Incremental mode (v1.0.35), Jerry bots, and Co-Op Forge rules.',
    updatedDate: '2026-12-27',
    verifiedAgainst: 'Patch v1.0.35 (Dec 26, 2026 — Grid Controls, Co-op Incremental & Co-op Forge)',
    quickAnswerTitle: '3-Second Answer — Item Rotation Hotkey & Co-Op Incremental Basics',
    quickAnswerSummary:
      'Hold or hover over any weapon, shield, or relic on your board and press R to rotate it 90 degrees clockwise. Rotation controls both board packing and which tile your combat sweep hits first. In Patch v1.0.35, you can also play all of Incremental Mode with 2 to 4 players under Play > Incremental > Co-op.',
    quickAnswerBullets: [
      'PC Rotation Hotkey: Grab (left-click hold) or hover over an inventory piece and press R to spin it 90° clockwise; dropping an item one cell off snaps into a swap.',
      'Turn-1 Sweep Timing: Rotate multi-cell weapons (such as 6-cell Sanguine Rapier or 7-cell Bear Claw) so their earliest occupied cell sits on Row 1, Tile #1.',
      '2–4 Player Co-Op Incremental (v1.0.35): Start from Play > Incremental > Co-op. Party saves stay separate from solo saves (held by the host), players can gift items in dungeons and the Hub, and hosts can add Jerry bots for open seats.',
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
        heading: '3. 2–4 Player Co-Op Incremental (v1.0.35) & Co-Op Forge Rules',
        paragraphs: [
          'Patch v1.0.35 expands online Co-Op to the full Incremental Mode under Play > Incremental > Co-op for 2 to 4 players. Every player picks a different character with their own skill tree and gear. When anyone opens a new dungeon, it unlocks for the whole party, and you can hand items to teammates in both the Hub and dungeons. If you are short a player, the host can add a Jerry bot who levels up and wears the loot he wins.',
          'Keep two save rules in mind: the party save is stored by the host (separate from your solo save, so continue with the same host), and you cannot resume a dungeon halfway yet—quitting mid-run keeps your Gold and loot, but the dungeon starts over. In standard Co-Op runs, pairing a Cleric healer with a frontline Knight or Paladin and feeding complementary items into the shared Co-Op Forge makes late floors far more forgiving.',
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
        question: 'Can you play Incremental Mode in Co-Op in Dungeonbound?',
        answer:
          'Yes. Patch v1.0.35 added 2–4 player Co-Op Incremental under Play > Incremental > Co-op, complete with item gifting, shared dungeon unlocks, separate host-kept party saves, and optional Jerry bot teammates.',
      },
    ],
  },
  {
    gameSlug: 'dungeonbound',
    topicSlug: 'characters-unlock-and-mods',
    targetQuery: 'dungeon bound characters',
    evidenceSource: "US Google Autocomplete ('dungeon bound characters', 'best characters', 'dungeon bound mods')",
    title: 'Dungeonbound All Characters Unlock Guide (v1.0.35 Cleric, 8 Returning Heroes, Tamer, Kidd & Mods)',
    h1: 'Dungeonbound All Characters, Patch v1.0.35 Unlocks & Steam Workshop Mods Guide',
    metaDescription:
      'How to unlock every character in Dungeonbound Patch v1.0.35: The Cleric (co-op & solo), 8 returning quest heroes (Pyrrha, Medea, Spartacus, Fujin, Nyx, Lilith, Sindri, Wildheart), Incremental unlocks, The Kidd, Jerry, and Steam Workshop mods.',
    updatedDate: '2026-12-27',
    verifiedAgainst: 'Patch v1.0.35 (Dec 26, 2026 — The Cleric, 8 Returning Heroes, Incremental Chain & Steam Workshop)',
    quickAnswerTitle: '30-Second Answer — Patch v1.0.35 Roster Expansion & How Mods Work',
    quickAnswerSummary:
      'Patch v1.0.35 adds The Cleric (unlocked separately for co-op by winning a co-op battle and for solo by healing 1,000 HP with Regen in solo climbs), restores 8 pre-1.0 heroes via individual quests, makes The Tamer, Albus, Makken, and Valkyrie unlockable in Incremental Mode starting from a Rogue quest, and gives every hero a unique passive and starting relic. Dungeonbound also supports official Steam Workshop mods via the in-game Mods menu.',
    quickAnswerBullets: [
      'The Cleric (v1.0.35 Healer): Win 1 co-op battle for Co-op Cleric; heal 1,000 HP with Regen in solo climbs for Solo Cleric. Adds 6 class items (2 co-op only).',
      '8 Returning Heroes (v1.0.35): Pyrrha (Flame Knight), Medea (Stormcaller), Spartacus (Revenant), Fujin (Gale Dancer), Nyx (Enchanter), Lilith (Blood Countess), Sindri (Armored Dwarf), and Wildheart—each has a quest, and already-completed quests unlock immediately.',
      'Incremental Unlocks + Secret Heroes: Unlock The Tamer, Albus, Makken, and Valkyrie sequentially in Incremental Mode starting with a Rogue quest; unlock The Kidd via 6 distinct statuses in 1 battle and Jerry via 25 rival Jerry defeats.',
    ],
    cheatSheetHeading: 'Dungeonbound v1.0.35 Hero Unlocks, Incremental Chain & Global Quest Weapons',
    cheatSheetColumns: ['Character / Global Unlock', 'Exact Unlock Requirement (v1.0.35)', 'Signature Mechanic & Best Build Fit'],
    cheatSheetRows: [
      {
        item: 'The Cleric (New in v1.0.35)',
        locationOrCombo: 'Co-op: win 1 co-op battle · Solo: heal 1,000 HP with Regen in solo climbs',
        effectOrRequirement: 'Shares 50% healing + Block with the most hurt co-op ally; stronger self-heal + Block solo; 6 new class items.',
      },
      {
        item: '8 Returning Heroes (v1.0.35)',
        locationOrCombo: '1 Quest Each (retroactive if already done)',
        effectOrRequirement: 'Pyrrha (Flame Knight), Medea (Stormcaller), Spartacus (Revenant), Fujin (Gale Dancer), Nyx (Enchanter), Lilith (Blood Countess), Sindri (Armored Dwarf), Wildheart.',
      },
      {
        item: 'Tamer -> Albus -> Makken -> Valkyrie',
        locationOrCombo: 'Sequential Incremental Quests (start with Rogue)',
        effectOrRequirement: 'Playable in Incremental Mode as of Patch v1.0.35; The Tamer also brings 35 Pets (6 unlocked by quests) from v1.0.33.',
      },
      {
        item: 'The Kidd (Secret Jester Hero)',
        locationOrCombo: 'Inflict 6 Different Statuses in 1 Single Battle',
        effectOrRequirement: 'Starts with Deck of Cards; introduces Hex status (ruptures when enemy HP <= Hex stacks) and 8 jester items.',
      },
      {
        item: 'Jerry (Secret Rival Hero)',
        locationOrCombo: 'Defeat 25 Cumulative Jerry Floor Encounters',
        effectOrRequirement: 'Rival kit; can also fill empty seats as a bot in Co-op Incremental or be toggled off in PvE Only climbs.',
      },
      {
        item: '9 Global Quest Weapons & Relics',
        locationOrCombo: '500/2k Kills · 10 Bosses · 15 Fuses/Curses · 500 Status · 50 Upgrades',
        effectOrRequirement: 'Unlocks Sanguine Rapier, Bear Claw, Galeforce Trident, Storm Sabre, Venom Claw, Emberbreaker, Bedrock Axe, Hoardmaster Scepter, and Prospector’s Kit.',
      },
      {
        item: 'Steam Workshop Custom Mods',
        locationOrCombo: 'Steam Workshop Subscribe -> In-Game Mods Toggle',
        effectOrRequirement: 'Adds community characters, item sets, and challenge mods without manual file patching.',
      },
    ],
    sections: [
      {
        id: 'easiest-way-to-unlock-the-kidd-and-jerry',
        heading: '1. Fastest Way to Unlock The Cleric, Returning Heroes, The Kidd & Jerry',
        paragraphs: [
          'For The Cleric, hop into a quick 2-player co-op match to grab her co-op unlock right away. For her solo unlock (1,000 HP healed with Regen in solo climbs), lean into Holy/Regen pieces on Paladin or Knight—longer Floor 5+ fights in v1.0.35 make stacking Regen ticks much easier than before. All 8 returning heroes (Pyrrha, Medea, Spartacus, Fujin, Nyx, Lilith, Sindri, and Wildheart) are gated by individual quests and unlock immediately if you finished those requirements on earlier patches.',
          'Unlocking The Kidd trips up players who stack pure physical damage because fights end before six distinct debuffs land. Run Alchemist or Rogue and buy cheap 1-to-3 cell items covering six different statuses (such as Poison, Burn, Bleed, Freeze, Vulnerable, and Stun/Blind) while holding a tanky Act 2 boss alive with Tile #1 Block. For Jerry, take rival nodes until you hit 25 cumulative wins (and remember you can disable Jerrys in PvE Only climbs once you are done farming him).',
        ],
      },
      {
        id: 'permanent-account-quest-weapons-for-every-character',
        heading: '2. Unlock All 9 Global Quest Weapons & the 23 Restored Steam Achievements',
        paragraphs: [
          'Clearing the 9 account-wide item quests permanently adds top Lead Forge weapons and economy relics to every hero’s shop pool, and Patch v1.0.35 also added 23 missing Steam achievements (95 total) with retroactive credit for completed quests:',
        ],
        bullets: [
          'Combat & Status Milestones (4 Items): Kill 500 Enemies unlocks Sanguine Rapier (6-cell Vampiric/Arcane); Kill 2,000 Enemies unlocks Bear Claw (40 ATK Beast claw); Kill 10 Bosses unlocks Galeforce Trident; Inflict 500 Status Effects unlocks Venom Claw (45% chance for 7 Poison).',
          'Forge, Upgrade & Altar Milestones (4 Items): Fuse 15 items unlocks Emberbreaker; Curse 15 items at Curse Altars unlocks Storm Sabre (+92 Dmg, 35% Stun); Upgrade any item to Lv.10 unlocks Bedrock Axe; Upgrade items 50 cumulative times unlocks Prospector’s Kit.',
          'Full Campaign Clear (1 Item): Clearing all 5 main dungeons unlocks Hoardmaster Scepter and opens Dungeon 6 (The Void Realm).',
        ],
      },
      {
        id: 'how-to-install-and-use-dungeonbound-mods',
        heading: '3. How to Install & Toggle Dungeonbound Mods (Official Steam Workshop)',
        paragraphs: [
          'Skip third-party `.exe` mod installers or external trainers. Dungeonbound supports Steam Workshop directly for custom heroes, relics, and balance mods.',
          'Open Dungeonbound in your Steam Library, open the Workshop tab, and click Subscribe on any mod compatible with Patch v1.0.35. After Steam finishes downloading, launch the game, open the Mods menu on the title screen, toggle your mods on, and start a fresh run. In Co-op or Co-op Incremental lobbies, keep everyone on the same mod list or run vanilla to avoid desyncs.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do you unlock The Cleric in Dungeonbound v1.0.35?',
        answer:
          'Win one co-op battle to unlock The Cleric for co-op, and heal 1,000 HP with Regen during solo climbs to unlock her for solo runs.',
      },
      {
        question: 'How do you unlock The Kidd in Dungeonbound?',
        answer:
          'Apply 6 different status effects to enemies within a single battle—easiest by mixing Poison, Burn, Bleed, Freeze, Vulnerable, and Stun/Blind on Alchemist against a high-HP Act 2 boss.',
      },
      {
        question: 'Does Dungeonbound have official mod support?',
        answer:
          'Yes. Subscribe to mods on the Dungeonbound Steam Workshop page and enable or disable them inside the in-game Mods menu.',
      },
    ],
  },
];
