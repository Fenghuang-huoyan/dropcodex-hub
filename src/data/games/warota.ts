import type { GameModule } from '../types';

export const warotaModule: GameModule = {
  "slug": "warota",
  "title": "Warota",
  "steamAppId": 2860490,
  "statusBadge": "BUILD #25823390 · CLIENT VERIFIED",
  "releaseLabel": "Unity 6000.2 Extract · 26 Hats, 20 Jobs & 7 Bosses",
  "engine": "26 Job Hats, Dual-Hat Mastery & Concert Defense",
  "genre": "Action RPG · Colony Automation",
  "officialStoreUrl": "https://store.steampowered.com/app/2860490/Warota_I_Live_Next_to_The_Demon_Kings_Castle_LOL/",
  "priceLabel": "Steam Early Access · Free Demo (#5214670)",
  "summary": "Client-extracted Warota (I Live Next to The Demon King's Castle LOL) workbench from Unity 6000.2.15f1 Build #25823390: plan Mana Silk, ingots, and Boss trophies across all 26 Job Class Hats (IDs 700001–700026), Village Chief dual-hat mastery, 20 villager automation tasks, and Demon King Live elemental turret defenses.",
  "hasRealMap": false,
  "hasPlayerTrading": false,
  "calcStyle": "economy",
  "unitSuffix": " Gold",
  "seo": {
    "overviewTitle": "Warota All 26 Job Hats, Village Automation & Boss Trophy Database — DropCodex",
    "overviewDesc": "Verified from Warota Unity 6000.2 Build #25823390: all 26 Job Class Hat recipes, Mana Silk & Boss trophy unlocks, dual-hat mastery, 20 villager jobs, and Concert defense stats.",
    "calcTitle": "Warota Hat Squad & Village Turret Material Calculator — DropCodex",
    "calcDesc": "Calculate exact Mana Silk, Iron Ingots, Amoradite, timber, and Boss trophies needed to outfit your villager hat roster and Demon King Live cannon defenses in Warota.",
    "calcHeading": "Warota — Job Hat Roster & Village Defense Material Planner",
    "calcCardTitle": "Job Hat & Concert Turret Material Planner",
    "calcCardDesc": "Compute exact Mana Silk, smelted ingots, planks, and Boss trophies for all 26 Job Hats and village defense turrets (Build #25823390).",
    "dbTitle": "Warota Complete Item, Job Hat & Boss Trophy Database — DropCodex",
    "dbDesc": "Searchable client-extracted Warota database: all 26 craftable Job Hats (700001–700026), village stations, elemental cannons, and Boss trophy ingredients.",
    "dbCardDesc": "Search all 26 Job Class Hats, village automation stations, elemental turrets, and Boss crafting materials.",
    "mapTitle": "Warota Boss Progression & Village Defense Reference — DropCodex",
    "mapDesc": "Regional Boss progression order and Demon King Live perimeter defense reference for Warota.",
    "mapCardDesc": "Boss progression order and village defense reference.",
    "valuesTitle": "Warota Hat Tier & Boss Stat Benchmarks — DropCodex",
    "valuesDesc": "Client-extracted Boss HP benchmarks and Job Hat crafting tiers in Warota.",
    "quickLookupHeading": "Verified Boss HP Gates, Trophy Hat Unlocks & Mastery Breakpoints"
  },
  "introParagraphs": [
    "Extracted directly from the Unity 6000.2.15f1 binary parameter tables (item_param, object_param, chara_param, protectionskill_param, ability_param, and work_param in Steam Demo Build #25823390), this Warota workbench eliminates guesswork around Job Hat unlocks, villager colony automation, and Demon King Live ('Concert') base raids.",
    "Core Mana Silk & Boss Trophy Progression: Every single one of the 26 craftable Job Class Hats (IDs 700001–700026) requires 1x Mana Silk (ID 10150) at its base. While gathering and workshop hats (Lumberjack, Farmer, Miner, Carpenter, Blacksmith) use field cloth, grass, and ingots, Tier 2 and Tier 3 combat/magic hats are strictly gated behind regional Boss trophies—King Pig's Cleaver from Pigmalion (6,000 HP) unlocks Knight's Helm (700013), Allie's Gloves (8,500 HP) unlock Martial Artist's Hat (700011) and Wizard's Hat (700021), Necromancer's Staff from Necro-Loner (12,000 HP) unlocks Cleric's Hat (700023), and Hellberos's Sparks (38,000 HP) unlock Ranger's Hat (700025).",
    "Village Chief Dual-Hat Mastery & Concert Turret Crew: Leveling your innate Village Chief mastery in ability_param unlocks global villager work speed, 'Move Home' relocation, villager expeditions, and the game-changing passive 'Lets villagers wear a second Hat'—allowing a single villager to combine gathering efficiency by day with Knight/Wizard raid defense at night. During Demon King Live raids, note that standard Cannons (26230) require Black Gunpowder, whereas Fire/Ice/Thunder Element Cannons (26240–26243) require a villager wearing a Mage-line hat (Apprentice, Sorcerer, Wizard, or Sage) to operate!"
  ],
  "playerFaqs": [
      {
        "question": "What changed in Warota Ver.0.3.8.2 (9 Dec 2026)?",
        "answer": "Ver.0.3.8.2 adds the Guard Shed village structure, renames the villager trait 'Ranch Expert' to 'Shed Lover', fixes an issue where abilities could fail to unlock upon leveling up, and resolves villager/monster AI bugs—specifically villagers failing to return from expeditions or trading trips, getting stuck targeting enemies they cannot attack, and uneven movement smoothing. Job Hat recipes, Boss HP tables, and Goddess Blessings from Build #25823390 remain unchanged in the patch notes.",
      },
      {
        "question": "What changed in Warota Ver.0.3.7.3 (3 Dec 2026)?",
        "answer": "Ver.0.3.7.3 adds a reward for completing Platina's Photo Card collection, a Wooden Planter flower bed (flowers grown in it can be harvested by Farmers), tweaks villager and monster behaviour, adds LOD support for some monsters, merges off-screen dropped items over a wider range and optimises calculations. Bug fixes include Blacksmiths prioritising Furnace tasks lower, villagers failing to return from expeditions, party members not attacking, water release degrading performance, and a missing Photo Card after defeating King Pig. The patch notes list no change to Job Hat recipes, Boss stats or Goddess Blessings, but the tables on this site were extracted from Demo Build #25823390, so treat in-game numbers as the final authority.",
      },
    {
      "question": "How do you unlock villagers wearing two Hats at the same time in Warota?",
      "answer": "Dual-hat equipping is unlocked through the player's innate Village Chief Mastery tree (ability_param). As you rank up Village Chief Mastery alongside village expansion, you unlock 'Move Home', villager expeditions, and the capstone perk 'Lets villagers wear a second Hat'—letting every resident pair a production hat (Farmer, Miner, Blacksmith) with a combat hat (Knight, Wizard, Cleric)."
    },
    {
      "question": "Why won't my villagers fire the Fire or Thunder Element Cannons during Demon King Live raids?",
      "answer": "According to client table work_param and item_param descriptions, standard Cannons (ID 26230) consume Black Gunpowder and can be manned by general defenders, whereas Elemental Cannons (Fire 26240, Ice 26241, Wind 26242, Thunder 26243) explicitly require a villager wearing a Mage-class Hat—Apprentice's Pointed Hat (700019), Sorcerer's Hat (700020), Wizard's Hat (700021), or Sage's Hat (700022)—to channel elemental shots."
    },
    {
      "question": "Which Bosses drop the trophies for Knight's Helm, Wizard's Hat, Cleric's Hat, and Ranger's Hat?",
      "answer": "Client table item_param maps each Boss weapon trophy directly: Pigmalion (6,000 HP) drops King Pig's Cleaver for Knight's Helm (700013); Allie (8,500 HP) drops Allie's Gloves for both Martial Artist's Hat (700011) and Wizard's Hat (700021); Necro-Loner (12,000 HP) drops Necromancer's Staff for Cleric's Hat (700023); Hellberos (38,000 HP) drops Hellberos's Sparks for Ranger's Hat (700025); Windanel drops General Winter's Naginata for Heavy Helm (700014) & Sage's Hat (700022); and Albida drops Albida's Gun for Brave Sphere (700015)."
    },
    {
      "question": "How does the Hat Case (ID 900074) automate villager job assignments?",
      "answer": "Crafted from 4x Fine Wooden Plank + 1x Iron Ingot + 1x Iron Key, the Hat Case stores spare Job Hats inside your settlement and lets villagers automatically equip or swap hats without manually opening each resident's inventory one by one."
    },
    {
      "question": "Why should you beware of the Crimson Rabbit in the field?",
      "answer": "In chara_param, the Named Elite Crimson Rabbit (enemy011b_named) has 10,000 HP, 40 ATK, 40 MAG, and 30 DEF—making it tougher than both early story Bosses Pigmalion (6,000 HP) and Allie (8,500 HP). Bring a Knight tank and Goddess Statue evasion blessings before engaging."
    }
  ],
  "art": {
    "header": "/images/games/warota/header.jpg",
    "hero": "/images/games/warota/hero.jpg",
    "mapBg": "/images/games/warota/map-bg.jpg"
  },
  "affiliateLinks": {
    "lootbarUrl": "https://www.lootbar.com/game-key/?aff_short=dropcodex",
    "steamKeyUrl": "https://www.lootbar.com/gift-card/xbox-game-pass?aff_short=dropcodex"
  },
  "items": [
    {
      "id": "wr-500",
      "icon": "📦",
      "name": "Iron Key",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 500]",
      "iconUrl": "/images/games/warota/items/item_500.png"
    },
    {
      "id": "wr-10000",
      "icon": "📦",
      "name": "Wood",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10000]",
      "iconUrl": "/images/games/warota/items/item_10000.png"
    },
    {
      "id": "wr-10002",
      "icon": "📦",
      "name": "Wooden Plank",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10002]",
      "iconUrl": "/images/games/warota/items/item_10002.png"
    },
    {
      "id": "wr-10003",
      "icon": "📦",
      "name": "Fine Wooden Plank",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10003]",
      "iconUrl": "/images/games/warota/items/item_10003.png"
    },
    {
      "id": "wr-10005",
      "icon": "📦",
      "name": "Hardwood",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10005]",
      "iconUrl": "/images/games/warota/items/item_10005.png"
    },
    {
      "id": "wr-10008",
      "icon": "📦",
      "name": "Mangrove Plank",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10008]",
      "iconUrl": "/images/games/warota/items/item_10008.png"
    },
    {
      "id": "wr-10102",
      "icon": "📦",
      "name": "Cloth",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10102]",
      "iconUrl": "/images/games/warota/items/item_10102.png"
    },
    {
      "id": "wr-10103",
      "icon": "📦",
      "name": "Fine Cloth",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10103]",
      "iconUrl": "/images/games/warota/items/item_10103.png"
    },
    {
      "id": "wr-10150",
      "icon": "🧵",
      "name": "Mana Silk",
      "category": "Core Hat Material",
      "rarity": "Rare",
      "baseValue": 120,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Mandatory core thread for all 26 Job Class Hats (1x per hat) [Client ID 10150]",
      "iconUrl": "/images/games/warota/items/item_10150.png"
    },
    {
      "id": "wr-10200",
      "icon": "📦",
      "name": "Stone",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10200]",
      "iconUrl": "/images/games/warota/items/item_10200.png"
    },
    {
      "id": "wr-10207",
      "icon": "📦",
      "name": "Clay",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10207]",
      "iconUrl": "/images/games/warota/items/item_10207.png"
    },
    {
      "id": "wr-10214",
      "icon": "📦",
      "name": "Radiant Crystal",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10214]",
      "iconUrl": "/images/games/warota/items/item_10214.png"
    },
    {
      "id": "wr-10219",
      "icon": "📦",
      "name": "Amoradite",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10219]",
      "iconUrl": "/images/games/warota/items/item_10219.png"
    },
    {
      "id": "wr-10400",
      "icon": "📦",
      "name": "Iron Ingot",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10400]",
      "iconUrl": "/images/games/warota/items/item_10400.png"
    },
    {
      "id": "wr-10401",
      "icon": "📦",
      "name": "Silver Ingot",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10401]",
      "iconUrl": "/images/games/warota/items/item_10401.png"
    },
    {
      "id": "wr-10402",
      "icon": "📦",
      "name": "Gold Ingot",
      "category": "Crafting Material",
      "rarity": "Common",
      "baseValue": 25,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10402]",
      "iconUrl": "/images/games/warota/items/item_10402.png"
    },
    {
      "id": "wr-50100",
      "icon": "📦",
      "name": "Dirty Cloth",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 50100]",
      "iconUrl": "/images/games/warota/items/item_50100.png"
    },
    {
      "id": "wr-50101",
      "icon": "📦",
      "name": "Rusty Scrap Iron",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 50101]",
      "iconUrl": "/images/games/warota/items/item_50101.png"
    },
    {
      "id": "wr-50201",
      "icon": "📦",
      "name": "Warrior's Armor Fragment",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 50201]",
      "iconUrl": "/images/games/warota/items/item_50201.png"
    },
    {
      "id": "wr-50202",
      "icon": "📦",
      "name": "Fire Pig Tusk",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 50202]",
      "iconUrl": "/images/games/warota/items/item_50202.png"
    },
    {
      "id": "wr-50301",
      "icon": "📦",
      "name": "Slime Core",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 50301]",
      "iconUrl": "/images/games/warota/items/item_50301.png"
    },
    {
      "id": "wr-50400",
      "icon": "📦",
      "name": "Bat Eye",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 50400]",
      "iconUrl": "/images/games/warota/items/item_50400.png"
    },
    {
      "id": "wr-50401",
      "icon": "📦",
      "name": "Bat Wing",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 50401]",
      "iconUrl": "/images/games/warota/items/item_50401.png"
    },
    {
      "id": "wr-50502",
      "icon": "📦",
      "name": "Fire Mana Core",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 50502]",
      "iconUrl": "/images/games/warota/items/item_50502.png"
    },
    {
      "id": "wr-50503",
      "icon": "📦",
      "name": "Ice Mana Core",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 50503]",
      "iconUrl": "/images/games/warota/items/item_50503.png"
    },
    {
      "id": "wr-50801",
      "icon": "📦",
      "name": "White Cloak",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 50801]",
      "iconUrl": "/images/games/warota/items/item_50801.png"
    },
    {
      "id": "wr-51100",
      "icon": "📦",
      "name": "Fluffy Fur",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 51100]",
      "iconUrl": "/images/games/warota/items/item_51100.png"
    },
    {
      "id": "wr-51200",
      "icon": "📦",
      "name": "Penguin Wing",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 51200]",
      "iconUrl": "/images/games/warota/items/item_51200.png"
    },
    {
      "id": "wr-51400",
      "icon": "📦",
      "name": "Bee Stinger",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 51400]",
      "iconUrl": "/images/games/warota/items/item_51400.png"
    },
    {
      "id": "wr-51500",
      "icon": "📦",
      "name": "Rage Scale",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 51500]",
      "iconUrl": "/images/games/warota/items/item_51500.png"
    },
    {
      "id": "wr-51600",
      "icon": "📦",
      "name": "Wolf Fang",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 51600]",
      "iconUrl": "/images/games/warota/items/item_51600.png"
    },
    {
      "id": "wr-51801",
      "icon": "📦",
      "name": "Water Gem",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 51801]",
      "iconUrl": "/images/games/warota/items/item_51801.png"
    },
    {
      "id": "wr-53000",
      "icon": "🏆",
      "name": "King Pig's Cleaver",
      "category": "Boss Trophy Drop",
      "rarity": "Legendary",
      "baseValue": 500,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Guaranteed Boss Trophy Drop · Unlocks Tier 2/3 Job Hats [Client ID 53000]",
      "iconUrl": "/images/games/warota/items/item_53000.png"
    },
    {
      "id": "wr-53001",
      "icon": "🏆",
      "name": "Necromancer's Staff",
      "category": "Boss Trophy Drop",
      "rarity": "Legendary",
      "baseValue": 500,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Guaranteed Boss Trophy Drop · Unlocks Tier 2/3 Job Hats [Client ID 53001]",
      "iconUrl": "/images/games/warota/items/item_53001.png"
    },
    {
      "id": "wr-53002",
      "icon": "🏆",
      "name": "Allie's Gloves",
      "category": "Boss Trophy Drop",
      "rarity": "Legendary",
      "baseValue": 500,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Guaranteed Boss Trophy Drop · Unlocks Tier 2/3 Job Hats [Client ID 53002]",
      "iconUrl": "/images/games/warota/items/item_53002.png"
    },
    {
      "id": "wr-53003",
      "icon": "📦",
      "name": "Slime Splitting Core",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 53003]",
      "iconUrl": "/images/games/warota/items/item_53003.png"
    },
    {
      "id": "wr-53004",
      "icon": "🏆",
      "name": "Hellberos's Sparks",
      "category": "Boss Trophy Drop",
      "rarity": "Legendary",
      "baseValue": 500,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Guaranteed Boss Trophy Drop · Unlocks Tier 2/3 Job Hats [Client ID 53004]",
      "iconUrl": "/images/games/warota/items/item_53004.png"
    },
    {
      "id": "wr-53005",
      "icon": "🏆",
      "name": "General Winter's Naginata",
      "category": "Boss Trophy Drop",
      "rarity": "Legendary",
      "baseValue": 500,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Guaranteed Boss Trophy Drop · Unlocks Tier 2/3 Job Hats [Client ID 53005]",
      "iconUrl": "/images/games/warota/items/item_53005.png"
    },
    {
      "id": "wr-53007",
      "icon": "📦",
      "name": "Penguin Pirates' Flag",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 53007]",
      "iconUrl": "/images/games/warota/items/item_53007.png"
    },
    {
      "id": "wr-53008",
      "icon": "📦",
      "name": "Bermuda's Trident",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 53008]",
      "iconUrl": "/images/games/warota/items/item_53008.png"
    },
    {
      "id": "wr-53009",
      "icon": "🏆",
      "name": "Albida's Gun",
      "category": "Boss Trophy Drop",
      "rarity": "Legendary",
      "baseValue": 500,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Guaranteed Boss Trophy Drop · Unlocks Tier 2/3 Job Hats [Client ID 53009]",
      "iconUrl": "/images/games/warota/items/item_53009.png"
    },
    {
      "id": "wr-55001",
      "icon": "📦",
      "name": "Wool",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 55001]",
      "iconUrl": "/images/games/warota/items/item_55001.png"
    },
    {
      "id": "wr-90000",
      "icon": "📦",
      "name": "Wild Grass",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 90000]",
      "iconUrl": "/images/games/warota/items/item_90000.png"
    },
    {
      "id": "wr-400000",
      "icon": "📦",
      "name": "Iron Pot",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 400000]",
      "iconUrl": "/images/games/warota/items/item_400000.png"
    },
    {
      "id": "wr-600000",
      "icon": "📦",
      "name": "Stone Hoe",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 600000]",
      "iconUrl": "/images/games/warota/items/item_600000.png"
    },
    {
      "id": "wr-10000016",
      "icon": "📦",
      "name": "Volcanic Block",
      "category": "Crafting Material",
      "rarity": "Uncommon",
      "baseValue": 60,
      "outputQty": 1,
      "craftTimeSec": 2,
      "powerKw": 0,
      "biomeOrSource": "Field gathering, villager automation, or monster drop [Client ID 10000016]",
      "iconUrl": "/images/games/warota/items/item_10000016.png"
    },
    {
      "id": "wr-21000",
      "icon": "🏗️",
      "name": "Workbench",
      "category": "Village Automation Station",
      "rarity": "Uncommon",
      "baseValue": 180,
      "outputQty": 1,
      "craftTimeSec": 8,
      "powerKw": 0,
      "biomeOrSource": "A workbench for crafting various items. [Client ID 21000]",
      "iconUrl": "/images/games/warota/items/item_21000.png",
      "recipe": [
        {
          "itemId": "wr-10000",
          "qty": 4
        },
        {
          "itemId": "wr-10002",
          "qty": 4
        }
      ]
    },
    {
      "id": "wr-21010",
      "icon": "🏗️",
      "name": "Furnace",
      "category": "Village Automation Station",
      "rarity": "Rare",
      "baseValue": 180,
      "outputQty": 1,
      "craftTimeSec": 8,
      "powerKw": 0,
      "biomeOrSource": "A furnace for crafting various items. [Client ID 21010]",
      "iconUrl": "/images/games/warota/items/item_21010.png",
      "recipe": [
        {
          "itemId": "wr-10000",
          "qty": 5
        },
        {
          "itemId": "wr-10207",
          "qty": 5
        },
        {
          "itemId": "wr-50101",
          "qty": 1
        },
        {
          "itemId": "wr-10219",
          "qty": 3
        }
      ]
    },
    {
      "id": "wr-21020",
      "icon": "🏗️",
      "name": "Anvil",
      "category": "Village Automation Station",
      "rarity": "Rare",
      "baseValue": 180,
      "outputQty": 1,
      "craftTimeSec": 8,
      "powerKw": 0,
      "biomeOrSource": "An anvil for blacksmiths to craft various items. [Client ID 21020]",
      "iconUrl": "/images/games/warota/items/item_21020.png",
      "recipe": [
        {
          "itemId": "wr-10400",
          "qty": 5
        }
      ]
    },
    {
      "id": "wr-21100",
      "icon": "🏗️",
      "name": "Campfire Cooking Pot",
      "category": "Village Automation Station",
      "rarity": "Uncommon",
      "baseValue": 180,
      "outputQty": 1,
      "craftTimeSec": 8,
      "powerKw": 0,
      "biomeOrSource": "A campfire pot for cooking various dishes. With a Chef's Hat equipped, all dishes can be cooked. [Client ID 21100]",
      "iconUrl": "/images/games/warota/items/item_21100.png",
      "recipe": [
        {
          "itemId": "wr-10200",
          "qty": 4
        },
        {
          "itemId": "wr-10000",
          "qty": 2
        },
        {
          "itemId": "wr-400000",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-21300",
      "icon": "🏗️",
      "name": "Scarecrow",
      "category": "Village Automation Station",
      "rarity": "Rare",
      "baseValue": 180,
      "outputQty": 1,
      "craftTimeSec": 8,
      "powerKw": 0,
      "biomeOrSource": "A scarecrow that marks a field. Villagers wearing a farmer's hat will till the field. [Client ID 21300]",
      "iconUrl": "/images/games/warota/items/item_21300.png",
      "recipe": [
        {
          "itemId": "wr-90000",
          "qty": 10
        },
        {
          "itemId": "wr-50100",
          "qty": 2
        },
        {
          "itemId": "wr-10000",
          "qty": 2
        },
        {
          "itemId": "wr-50400",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-21400",
      "icon": "🏗️",
      "name": "Storage Box",
      "category": "Village Automation Station",
      "rarity": "Uncommon",
      "baseValue": 180,
      "outputQty": 1,
      "craftTimeSec": 8,
      "powerKw": 0,
      "biomeOrSource": "A box for storing materials. Villagers can also store and retrieve harvested materials and work supplies. [Client ID 21400]",
      "iconUrl": "/images/games/warota/items/item_21400.png",
      "recipe": [
        {
          "itemId": "wr-10000",
          "qty": 2
        },
        {
          "itemId": "wr-10002",
          "qty": 2
        }
      ]
    },
    {
      "id": "wr-21500",
      "icon": "🏗️",
      "name": "Wooden Toilet",
      "category": "Village Automation Station",
      "rarity": "Uncommon",
      "baseValue": 180,
      "outputQty": 1,
      "craftTimeSec": 8,
      "powerKw": 0,
      "biomeOrSource": "A wooden outhouse. Villagers use it to keep the village clean. [Client ID 21500]",
      "iconUrl": "/images/games/warota/items/item_21500.png",
      "recipe": [
        {
          "itemId": "wr-10000",
          "qty": 2
        },
        {
          "itemId": "wr-10002",
          "qty": 5
        }
      ]
    },
    {
      "id": "wr-900074",
      "icon": "🧰",
      "name": "Hat Case",
      "category": "Village Automation Station",
      "rarity": "Epic",
      "baseValue": 380,
      "outputQty": 1,
      "craftTimeSec": 12,
      "powerKw": 0,
      "biomeOrSource": "A storage case made of fine wood. Villagers will actively choose this container first when putting away hats. [Client ID 900074]",
      "iconUrl": "/images/games/warota/items/item_900074.png",
      "recipe": [
        {
          "itemId": "wr-10003",
          "qty": 4
        },
        {
          "itemId": "wr-10400",
          "qty": 1
        },
        {
          "itemId": "wr-500",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-20004",
      "icon": "🏗️",
      "name": "Iron Fence",
      "category": "Village Automation Station",
      "rarity": "Uncommon",
      "baseValue": 180,
      "outputQty": 1,
      "craftTimeSec": 8,
      "powerKw": 0,
      "biomeOrSource": "A fence woven from iron. Stackable. Prevents monsters from entering. [Client ID 20004]",
      "iconUrl": "/images/games/warota/items/item_20004.png",
      "recipe": [
        {
          "itemId": "wr-10400",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-26230",
      "icon": "💣",
      "name": "Cannon",
      "category": "Concert Defense & Turret",
      "rarity": "Epic",
      "baseValue": 380,
      "outputQty": 1,
      "craftTimeSec": 12,
      "powerKw": 0,
      "biomeOrSource": "A device that fires cannonballs at approaching monsters. Assigning a Hunter's class hat to a villager shortens the firing interval. [Client ID 26230]",
      "iconUrl": "/images/games/warota/items/item_26230.png",
      "recipe": [
        {
          "itemId": "wr-10008",
          "qty": 2
        },
        {
          "itemId": "wr-10400",
          "qty": 5
        },
        {
          "itemId": "wr-10000016",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-26240",
      "icon": "💣",
      "name": "Fire Element Cannon",
      "category": "Concert Defense & Turret",
      "rarity": "Epic",
      "baseValue": 380,
      "outputQty": 1,
      "craftTimeSec": 12,
      "powerKw": 0,
      "biomeOrSource": "A device that fires fireballs at approaching monsters. Assigning a Magician's class hat to a villager shortens the firing interval. [Client ID 26240]",
      "iconUrl": "/images/games/warota/items/item_26240.png",
      "recipe": [
        {
          "itemId": "wr-50502",
          "qty": 1
        },
        {
          "itemId": "wr-10005",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-26243",
      "icon": "💣",
      "name": "Thunder Element Cannon",
      "category": "Concert Defense & Turret",
      "rarity": "Epic",
      "baseValue": 380,
      "outputQty": 1,
      "craftTimeSec": 12,
      "powerKw": 0,
      "biomeOrSource": "A device that zaps approaching monsters. Assigning a Magician's class hat to a villager shortens the firing interval. [Client ID 26243]",
      "iconUrl": "/images/games/warota/items/item_26243.png",
      "recipe": [
        {
          "itemId": "wr-10214",
          "qty": 5
        },
        {
          "itemId": "wr-51600",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700001",
      "icon": "🎩",
      "name": "Lumberjack's Hat",
      "category": "Job Class Hat",
      "rarity": "Uncommon",
      "baseValue": 150,
      "outputQty": 1,
      "craftTimeSec": 5,
      "powerKw": 0,
      "biomeOrSource": "The wearer gains the abilities of a Lumberjack. Improves logging proficiency and reduces work time. [Client ID 700001]",
      "iconUrl": "/images/games/warota/items/item_700001.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-50100",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700002",
      "icon": "🎩",
      "name": "Farmer's Hat",
      "category": "Job Class Hat",
      "rarity": "Uncommon",
      "baseValue": 150,
      "outputQty": 1,
      "craftTimeSec": 5,
      "powerKw": 0,
      "biomeOrSource": "The wearer gains the abilities of a farmer. Improves farming proficiency and reduces work time. [Client ID 700002]",
      "iconUrl": "/images/games/warota/items/item_700002.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-90000",
          "qty": 10
        },
        {
          "itemId": "wr-600000",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700003",
      "icon": "🎩",
      "name": "Rancher's Hat",
      "category": "Job Class Hat",
      "rarity": "Uncommon",
      "baseValue": 150,
      "outputQty": 1,
      "craftTimeSec": 5,
      "powerKw": 0,
      "biomeOrSource": "The wearer becomes skilled at tending livestock. Increases animal capture rate and unlocks animal tending. [Client ID 700003]",
      "iconUrl": "/images/games/warota/items/item_700003.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-50201",
          "qty": 1
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700004",
      "icon": "🎩",
      "name": "Miner's Hat",
      "category": "Job Class Hat",
      "rarity": "Uncommon",
      "baseValue": 150,
      "outputQty": 1,
      "craftTimeSec": 5,
      "powerKw": 0,
      "biomeOrSource": "The wearer's mining skill improves. Works even in harsh conditions like strong winds. [Client ID 700004]",
      "iconUrl": "/images/games/warota/items/item_700004.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-50101",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700005",
      "icon": "🎩",
      "name": "Chef's Hat",
      "category": "Job Class Hat",
      "rarity": "Uncommon",
      "baseValue": 150,
      "outputQty": 1,
      "craftTimeSec": 5,
      "powerKw": 0,
      "biomeOrSource": "The wearer's cooking skill improves. Allows preparation of special dishes only a cook can make. [Client ID 700005]",
      "iconUrl": "/images/games/warota/items/item_700005.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-51100",
          "qty": 1
        },
        {
          "itemId": "wr-10400",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700006",
      "icon": "🎩",
      "name": "Blacksmith's Hat",
      "category": "Job Class Hat",
      "rarity": "Uncommon",
      "baseValue": 150,
      "outputQty": 1,
      "craftTimeSec": 5,
      "powerKw": 0,
      "biomeOrSource": "The wearer's smithing skill improves. Lets you craft gear and hats only smiths can make. [Client ID 700006]",
      "iconUrl": "/images/games/warota/items/item_700006.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-51500",
          "qty": 1
        },
        {
          "itemId": "wr-10400",
          "qty": 1
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700007",
      "icon": "🎩",
      "name": "Mastersmith's Hat",
      "category": "Job Class Hat",
      "rarity": "Legendary",
      "baseValue": 650,
      "outputQty": 1,
      "craftTimeSec": 14,
      "powerKw": 0,
      "biomeOrSource": "A hat imbued with the secrets of ancient smithing. Lets you craft gear and hats only Master Smiths can make. [Client ID 700007]",
      "iconUrl": "/images/games/warota/items/item_700007.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700008",
      "icon": "🎩",
      "name": "Tailor's Hat",
      "category": "Job Class Hat",
      "rarity": "Uncommon",
      "baseValue": 150,
      "outputQty": 1,
      "craftTimeSec": 5,
      "powerKw": 0,
      "biomeOrSource": "The wearer's tailoring skill improves. Allows creation of various clothing. [Client ID 700008]",
      "iconUrl": "/images/games/warota/items/item_700008.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-51400",
          "qty": 1
        },
        {
          "itemId": "wr-55001",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700009",
      "icon": "🎩",
      "name": "Carpenter's Hat",
      "category": "Job Class Hat",
      "rarity": "Uncommon",
      "baseValue": 150,
      "outputQty": 1,
      "craftTimeSec": 5,
      "powerKw": 0,
      "biomeOrSource": "The wearer's carpentry skill improves. Lets you build structures only carpenters can build. [Client ID 700009]",
      "iconUrl": "/images/games/warota/items/item_700009.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-50100",
          "qty": 1
        },
        {
          "itemId": "wr-10000",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700010",
      "icon": "🎩",
      "name": "Merchant's Hat",
      "category": "Job Class Hat",
      "rarity": "Uncommon",
      "baseValue": 150,
      "outputQty": 1,
      "craftTimeSec": 5,
      "powerKw": 0,
      "biomeOrSource": "The wearer's merchant skill improves. Allows buying low and selling high. [Client ID 700010]",
      "iconUrl": "/images/games/warota/items/item_700010.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-50801",
          "qty": 1
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700011",
      "icon": "🎩",
      "name": "Martial Artist's Hat",
      "category": "Job Class Hat",
      "rarity": "Epic",
      "baseValue": 420,
      "outputQty": 1,
      "craftTimeSec": 10,
      "powerKw": 0,
      "biomeOrSource": "The wearer learns martial arts for fighting with fists. Grants access to swift striking Arts. [Client ID 700011]",
      "iconUrl": "/images/games/warota/items/item_700011.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53002",
          "qty": 1
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700012",
      "icon": "🎩",
      "name": "Warrior's Helm",
      "category": "Job Class Hat",
      "rarity": "Rare",
      "baseValue": 240,
      "outputQty": 1,
      "craftTimeSec": 6,
      "powerKw": 0,
      "biomeOrSource": "The wearer gains the power of a warrior. Grants access to sword-based Arts, Guard, and more. [Client ID 700012]",
      "iconUrl": "/images/games/warota/items/item_700012.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-50101",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700013",
      "icon": "🎩",
      "name": "Knight's Helm",
      "category": "Job Class Hat",
      "rarity": "Epic",
      "baseValue": 420,
      "outputQty": 1,
      "craftTimeSec": 10,
      "powerKw": 0,
      "biomeOrSource": "The wearer gains the power of a knight. Grants access to advanced Arts. [Client ID 700013]",
      "iconUrl": "/images/games/warota/items/item_700013.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53000",
          "qty": 1
        },
        {
          "itemId": "wr-10400",
          "qty": 1
        },
        {
          "itemId": "wr-10219",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700014",
      "icon": "🎩",
      "name": "Heavy Helm",
      "category": "Job Class Hat",
      "rarity": "Legendary",
      "baseValue": 650,
      "outputQty": 1,
      "craftTimeSec": 14,
      "powerKw": 0,
      "biomeOrSource": "This helm grants its wearer the power of a Heavy Knight. Lets the wearer learn guarding attacks and piercing arts. [Client ID 700014]",
      "iconUrl": "/images/games/warota/items/item_700014.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53005",
          "qty": 1
        },
        {
          "itemId": "wr-10400",
          "qty": 1
        },
        {
          "itemId": "wr-10401",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700015",
      "icon": "🎩",
      "name": "Brave Sphere",
      "category": "Job Class Hat",
      "rarity": "Legendary",
      "baseValue": 650,
      "outputQty": 1,
      "craftTimeSec": 14,
      "powerKw": 0,
      "biomeOrSource": "This helm grants its wearer the power of a Hero. Lets the wearer learn various sword-and-magic arts. [Client ID 700015]",
      "iconUrl": "/images/games/warota/items/item_700015.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53009",
          "qty": 1
        },
        {
          "itemId": "wr-10402",
          "qty": 1
        },
        {
          "itemId": "wr-51801",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700016",
      "icon": "🎩",
      "name": "Thief's Hat",
      "category": "Job Class Hat",
      "rarity": "Rare",
      "baseValue": 240,
      "outputQty": 1,
      "craftTimeSec": 6,
      "powerKw": 0,
      "biomeOrSource": "This helm grants its wearer the power of a Thief. Can learn arts that allow stealing items that monsters have taken. [Client ID 700016]",
      "iconUrl": "/images/games/warota/items/item_700016.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-50202",
          "qty": 1
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        },
        {
          "itemId": "wr-10401",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700017",
      "icon": "🎩",
      "name": "Assassin's Hat",
      "category": "Job Class Hat",
      "rarity": "Rare",
      "baseValue": 240,
      "outputQty": 1,
      "craftTimeSec": 6,
      "powerKw": 0,
      "biomeOrSource": "This helm grants its wearer the power of an Assassin. It allows the wearer to learn deadly arts that never miss. [Client ID 700017]",
      "iconUrl": "/images/games/warota/items/item_700017.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53007",
          "qty": 1
        },
        {
          "itemId": "wr-10401",
          "qty": 1
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700018",
      "icon": "🎩",
      "name": "Ninja's Hat",
      "category": "Job Class Hat",
      "rarity": "Legendary",
      "baseValue": 650,
      "outputQty": 1,
      "craftTimeSec": 14,
      "powerKw": 0,
      "biomeOrSource": "This helm grants its wearer the power of a Ninja. It allows the wearer to learn a variety of ninjutsu arts. [Client ID 700018]",
      "iconUrl": "/images/games/warota/items/item_700018.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-51801",
          "qty": 1
        },
        {
          "itemId": "wr-10402",
          "qty": 1
        },
        {
          "itemId": "wr-10103",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700019",
      "icon": "🎩",
      "name": "Apprentice's Pointed Hat",
      "category": "Job Class Hat",
      "rarity": "Rare",
      "baseValue": 240,
      "outputQty": 1,
      "craftTimeSec": 6,
      "powerKw": 0,
      "biomeOrSource": "This hat awakens the wearer's talent for magic. It allows the wearer to learn basic magic arts. [Client ID 700019]",
      "iconUrl": "/images/games/warota/items/item_700019.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-50301",
          "qty": 3
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700020",
      "icon": "🎩",
      "name": "Sorcerer's Hat",
      "category": "Job Class Hat",
      "rarity": "Rare",
      "baseValue": 240,
      "outputQty": 1,
      "craftTimeSec": 6,
      "powerKw": 0,
      "biomeOrSource": "This hat awakens the wearer's aptitude as a Sorcerer. It allows the wearer to learn advanced magic arts. [Client ID 700020]",
      "iconUrl": "/images/games/warota/items/item_700020.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53003",
          "qty": 1
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700021",
      "icon": "🎩",
      "name": "Wizard's Hat",
      "category": "Job Class Hat",
      "rarity": "Epic",
      "baseValue": 420,
      "outputQty": 1,
      "craftTimeSec": 10,
      "powerKw": 0,
      "biomeOrSource": "This hat awakens the wearer's aptitude as a Wizard. It allows the wearer to learn legendary magic arts. [Client ID 700021]",
      "iconUrl": "/images/games/warota/items/item_700021.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53002",
          "qty": 1
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700022",
      "icon": "🎩",
      "name": "Sage's Hat",
      "category": "Job Class Hat",
      "rarity": "Legendary",
      "baseValue": 650,
      "outputQty": 1,
      "craftTimeSec": 14,
      "powerKw": 0,
      "biomeOrSource": "This hat awakens the wearer's aptitude as a Sage. It allows the wearer to learn legendary magic arts. [Client ID 700022]",
      "iconUrl": "/images/games/warota/items/item_700022.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53005",
          "qty": 1
        },
        {
          "itemId": "wr-50502",
          "qty": 1
        },
        {
          "itemId": "wr-50503",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700023",
      "icon": "🎩",
      "name": "Cleric's Hat",
      "category": "Job Class Hat",
      "rarity": "Epic",
      "baseValue": 420,
      "outputQty": 1,
      "craftTimeSec": 10,
      "powerKw": 0,
      "biomeOrSource": "This hat imbues its wearer with holy power. It lets the wearer learn mythic grand magic arts. [Client ID 700023]",
      "iconUrl": "/images/games/warota/items/item_700023.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53001",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700024",
      "icon": "🎩",
      "name": "Hunter's Hat",
      "category": "Job Class Hat",
      "rarity": "Rare",
      "baseValue": 240,
      "outputQty": 1,
      "craftTimeSec": 6,
      "powerKw": 0,
      "biomeOrSource": "The wearer of this hat gains hunting skills. It allows the wearer to learn ranged attack arts. [Client ID 700024]",
      "iconUrl": "/images/games/warota/items/item_700024.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-50401",
          "qty": 1
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700025",
      "icon": "🎩",
      "name": "Ranger's Hat",
      "category": "Job Class Hat",
      "rarity": "Legendary",
      "baseValue": 650,
      "outputQty": 1,
      "craftTimeSec": 14,
      "powerKw": 0,
      "biomeOrSource": "The wearer of this hat gains hunting skills. It allows the wearer to learn higher-tier ranged attack arts. [Client ID 700025]",
      "iconUrl": "/images/games/warota/items/item_700025.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53004",
          "qty": 1
        },
        {
          "itemId": "wr-10102",
          "qty": 1
        }
      ]
    },
    {
      "id": "wr-700026",
      "icon": "🎩",
      "name": "Sniper's Hat",
      "category": "Job Class Hat",
      "rarity": "Legendary",
      "baseValue": 650,
      "outputQty": 1,
      "craftTimeSec": 14,
      "powerKw": 0,
      "biomeOrSource": "The wearer of this hat gains hunting skills. It allows the wearer to learn the most powerful ranged attack arts. [Client ID 700026]",
      "iconUrl": "/images/games/warota/items/item_700026.png",
      "recipe": [
        {
          "itemId": "wr-10150",
          "qty": 1
        },
        {
          "itemId": "wr-53008",
          "qty": 1
        },
        {
          "itemId": "wr-51200",
          "qty": 1
        }
      ]
    }
  ],
  "mapPins": [],
  "tradeValues": [
    {
      "name": "Hellberos — Hellhound (boss004a)",
      "icon": "🔥",
      "score": 38000,
      "demand": 10,
      "rarity": "Legendary",
      "trend": "Rising"
    },
    {
      "name": "Necro-Loner — Necromancer (boss002a)",
      "icon": "💀",
      "score": 12000,
      "demand": 9,
      "rarity": "Epic",
      "trend": "Stable"
    },
    {
      "name": "Crimson Rabbit — Named Elite",
      "icon": "🐇",
      "score": 10000,
      "demand": 8,
      "rarity": "Epic",
      "trend": "Stable"
    },
    {
      "name": "Allie — Hell General (boss003a)",
      "icon": "🥊",
      "score": 8500,
      "demand": 9,
      "rarity": "Rare",
      "trend": "Stable"
    },
    {
      "name": "Pigmalion — The King Pig (boss001a)",
      "icon": "🐗",
      "score": 6000,
      "demand": 8,
      "rarity": "Rare",
      "trend": "Stable"
    }
  ],
  "quickCodes": [
    {
      "target": "Pigmalion (6,000 HP · 25 ATK · 20 DEF)",
      "regionOrUnlock": "King Pig's Cleaver Trophy",
      "codeOrCombo": "Unlocks Knight's Helm (700013)",
      "type": "Progression Gate",
      "note": "First story boss; rematch boss001a_2 awards 500 EXP for rapid Hat Mastery farming."
    },
    {
      "target": "Allie — Hell General (8,500 HP · 35 ATK)",
      "regionOrUnlock": "Allie's Gloves Trophy",
      "codeOrCombo": "Wizard (700021) & Martial Artist (700011)",
      "type": "Progression Gate",
      "note": "Pure physical boss (0 MAG); tank with Knight's Helm + Iron Shield."
    },
    {
      "target": "Necro-Loner (12,000 HP · 25 ATK · 35 MAG)",
      "regionOrUnlock": "Necromancer's Staff Trophy",
      "codeOrCombo": "Unlocks Cleric's Hat (700023)",
      "type": "Progression Gate",
      "note": "Unlocks party healing + Priest job to convert captured/visiting NPCs into villagers."
    },
    {
      "target": "Hellberos (38,000 HP · 55 ATK · 55 MAG · 35 DEF)",
      "regionOrUnlock": "Hellberos's Sparks Trophy",
      "codeOrCombo": "Unlocks Ranger's Hat (700025)",
      "type": "Progression Gate",
      "note": "Early Access stat wall; stack Infernal Cauldron meals + Goddess Statue evasion blessings."
    },
    {
      "target": "Village Chief Mastery Capstone",
      "regionOrUnlock": "ability_param Passive Perk",
      "codeOrCombo": "Villagers Wear 2nd Hat",
      "type": "Progression Gate",
      "note": "Pairs daytime gathering hats (Farmer/Miner) with nighttime Concert defense hats (Knight/Wizard)."
    },
    {
      "target": "Elemental Cannons (IDs 26240–26243)",
      "regionOrUnlock": "Demon King Live Defense",
      "codeOrCombo": "Requires Mage-Hat Villager",
      "type": "Progression Gate",
      "note": "Only Apprentice, Sorcerer, Wizard, or Sage hatted villagers can crew elemental cannons."
    }
  ]
};
