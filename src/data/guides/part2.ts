import type { GameGuide } from './types';

export const guidesPart2: GameGuide[] = [
  {
    gameSlug: 'marvel-rivals',
    title: 'Marvel Rivals Lattice & BattlePass Guide: 2,180 Pack Breakpoint, Luxury Rebate Math & Zero-Waste Top-Ups',
    metaDescription: 'Complete Marvel Rivals currency optimization guide: official USD Lattice bonus rates, how 20 free Heroic Units unlock 2,200 Legendary skins for $19.99, and Luxury BattlePass 1,200-currency rebates.',
    eyebrow: 'Official US Store Tiers Verified · Currency & Bundle Math',
    updatedDate: '2026-11-30',
    verifiedAgainst: 'Marvel Rivals Official In-Game Store Tiers ($0.99–$99.99) & Luxury Pass Track',
    readingMinutes: 10,
    executiveSummary: [
      'Never buy a $19.99 + $0.99 pack stack ($20.98) for a 2,200-Unit Legendary Hero Bundle if you own even 20 free Units from Heroic Achievements—1× $19.99 Pack (2,180 Lattice) + 20 free Units hits 2,200 with $0 wasted!',
      'The 990-Lattice Luxury BattlePass ($9.99 pack) returns 600 Lattice + 600 Units upon completion—dropping every subsequent season pass renewal down to just 390 net new Lattice ($4.99 pack).',
      'Gold Lattice converts 1:1 into Blue Units at any time, whereas Blue Units CANNOT convert back into Gold Lattice—never convert Lattice manually until the exact second you click purchase on a skin!',
      'Completed Luxury BattlePasses in Marvel Rivals never expire across seasons once purchased, removing FOMO timer traps so you can claim all 1,200 rebate currency at your own pace.'
    ],
    sections: [
      {
        id: 'dual-currency-conversion-rule',
        heading: '1. Gold Lattice vs. Blue Units vs. Chrono Tokens: The One-Way Conversion Rule',
        paragraphs: [
          'Marvel Rivals divides its store and seasonal progression across three distinct currencies, and misunderstanding their one-way conversion hierarchy is the #1 reason players accidentally lock themselves out of next season’s BattlePass. Gold Lattice is the premium paid currency purchased in packs from $0.99 (100 Lattice) up to $99.99 (11,680 Lattice). Blue Units buy Hero Skin Bundles (typically 1,600 for Epic bundles and 2,200 for Legendary bundles) and are earned free through Heroic Journey achievements, seasonal events, and BattlePass pages. Purple Chrono Tokens unlock items inside BattlePass pages and reset under seasonal rules.',
          'Memorize the golden rule: Gold Lattice can Unlock Luxury BattlePasses AND top off Blue Unit skin purchases 1:1 on checkout, whereas Blue Units can NEVER buy a Luxury BattlePass! Players frequently open the currency exchange tab right after topping up 1,000 or 2,180 Lattice and convert their entire stack into Blue Units "just to tidy up their wallet"—only to realize two weeks later that their Blue Units cannot purchase the 990-Lattice Luxury Pass.',
          'Always leave 100% of your purchased currency sitting as Gold Lattice. Whenever you buy a 1,600 or 2,200 Unit skin in the cosmetics shop, the checkout prompt automatically drains your free Blue Units first and pulls only the exact missing shortfall from your Gold Lattice at a 1:1 ratio.'
        ]
      },
      {
        id: 'legendary-2180-breakpoint',
        heading: '2. The $19.99 (2,180 Lattice) vs. 2,200 Legendary Skin Breakpoint Explained',
        paragraphs: [
          'Look closely at the official US store pricing table: Legendary Hero Skin Bundles (comprising skin + MVP animation + emote + nameplate + spray) are priced at 2,200 Units, while the mid-tier $19.99 top-up pack awards 1,980 Base + 200 Bonus = 2,180 Lattice—leaving a tiny, deliberate 20-Unit gap! Uninformed buyers immediately spend an extra $0.99 on the 100-Lattice starter pack ($20.98 total) just to bridge those missing 20 Units.',
          'Before spending an extra cent, open Career Profile → Achievements → Heroic Journey or Seasonal Event Challenges. Almost every active Marvel Rivals account sitting past Level 5 already holds 100 to 400+ free Blue Units—or sits one 5-minute Quick Match achievement away from claiming a 100-Unit milestone. Entering Target = 2,200 and Current Owned ≥ 20 in our Marvel Rivals Lattice Calculator confirms that 1× $19.99 Pack (2,180 Lattice) + 20 free Units unlocks the full 2,200 Legendary Bundle for $19.99 flat with zero leftover dust!'
        ],
        table: {
          caption: 'Official Marvel Rivals US Store Packs, Bonus Yields & Optimal Unlock Pairings',
          headers: ['Store Pack Price', 'Base + Bonus = Total', 'Lattice per $1 USD', 'Optimal Unlock Strategy'],
          rows: [
            ['$0.99 USD', '100 + 0 = 100 Lattice', '101.02 / $', 'Emergency 10–90 gap filler only (farm free Units first!)'],
            ['$4.99 USD', '500 + 0 = 500 Lattice', '100.20 / $', 'Season 2+ Luxury Pass renewal (bridges 390 gap after 600 rebate)'],
            ['$9.99 USD', '1,000 + 0 = 1,000 Lattice', '100.10 / $', 'First 990 Luxury BattlePass (+10 spare; returns 600L + 600U)'],
            ['$19.99 USD', '1,980 + 200 = 2,180 Lattice', '109.05 / $ (+9.0%)', 'Pair w/ 20 Free Units → Exact 2,200 Legendary Bundle'],
            ['$49.99 USD', '4,980 + 700 = 5,680 Lattice', '113.62 / $ (+13.5%)', '2× Legendary Bundles (4,400) + 990 Luxury Pass (5,390 total)'],
            ['$99.99 USD', '9,980 + 1,700 = 11,680 Lattice', '116.81 / $ (+16.7%)', '5× Legendary Bundles (11,000) + 680 Lattice reserve']
          ]
        }
      },
      {
        id: 'luxury-battlepass-compounding',
        heading: '3. Luxury BattlePass Rebate Loop: Turning $9.99 Into Perpetual Seasons + Skins',
        paragraphs: [
          'Unlocking the standard 990-Lattice Luxury BattlePass (skip the overpriced +20% token boost tier unless you start in the final weekend and refuse to do daily missions) costs one $9.99 pack (1,000 Lattice, leaving 10 Lattice in wallet). Completing all BattlePass pages returns 600 Gold Lattice AND 600 Blue Units alongside multiple Epic/Legendary seasonal skins.',
          'Trace how that compounds across two seasons: after Season N finishes, you hold 610 Gold Lattice + 600 Blue Units. When Season N+1 launches (990 Lattice), your net Lattice shortfall is only 990 - 610 = 380 Lattice—covered effortlessly by a single $4.99 pack (500 Lattice, leaving 120 spare Lattice), while another +600 Blue Units stack toward a completely free 1,600-Unit Epic shop skin by Season N+2! Better yet, purchased Luxury Passes in Marvel Rivals carry permanent non-expiring access, so busy weeks never forfeit paid skins.'
        ]
      },
      {
        id: 'bundle-discount-proration',
        heading: '4. Individual Skin Only (1,400 / 2,000) vs. Full Bundle (1,600 / 2,200) Math',
        paragraphs: [
          'Inside every shop showcase page, scrolling slightly below the big Bundle button reveals an option to buy the costume skin standalone (typically 1,400 Units for Epic or 2,000 Units for Legendary, saving 200 Units by skipping the MVP screen, emote, spray, and nameplate). However, if you later decide you want the matching MVP animation, buying the remaining bundle pieces separately costs noticeably more than the initial +200 Unit bundle add-on. Only buy standalone skins on secondary flex heroes where you are 100% certain you will never equip the MVP animation.'
        ]
      },
      {
        id: 'uid-topup-safety-checklist',
        heading: '5. Password-Free UID Recharge Verification & Account Safety',
        paragraphs: [
          'If you compare discounted UID recharge bundles against direct in-game store rates, follow strict account-security hygiene: legitimate direct UID top-up channels require ONLY your public numeric Marvel Rivals UID (copied from the top-right profile screen) and never ask for your Steam, Epic, PSN, or NetEase login password or 2FA code. Always compare the final checkout total after any platform handling fee against our calculator’s Official Retail USD baseline before confirming.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Pre-converting Gold Lattice into Blue Units in your wallet',
        fix: 'Keep all paid currency as Gold Lattice—checkout auto-converts 1:1 for skins while preserving Lattice eligibility for 990 BattlePasses.'
      },
      {
        title: 'Buying the upgraded +Chrono Token Luxury Pass tier on Week 1',
        fix: 'Weekly and seasonal challenges easily overcap standard 990 Luxury Pass pages, and purchased Luxury Passes never expire.'
      },
      {
        title: 'Adding a $0.99 pack onto $19.99 without checking Heroic Journey',
        fix: 'Grab 20 free Blue Units from one quick achievement so $19.99 (2,180) reaches 2,200 cleanly.'
      }
    ]
  },
  {
    gameSlug: 'hero-clash',
    title: 'Hero Clash Red Diamonds & Progression Guide: 2× 9,999 Split-Pack Math, Event Budgets & S+ Awakening',
    metaDescription: 'Save up to 11.8% on Hero Clash Red Diamonds: exact math behind why 2× 9,999 Packs ($176.40) beat the $199.99 tier by $9.60, S+ faction scroll hoarding, and active gift code redemption.',
    eyebrow: '9-Tier Pricing Audited · Red Diamonds & S+ Event Math',
    updatedDate: '2026-11-30',
    verifiedAgainst: 'Hero Clash Official In-App Store ($2.99–$199.99) & UID Direct Rate Tables',
    readingMinutes: 10,
    executiveSummary: [
      'Buying 2× 9,999+400 Packs via UID recharge costs $176.40 USD for 20,798 Red Diamonds—saving $23.58 vs. in-app retail AND $9.60 compared to buying the single 19,999+800 Pack ($186.00)!',
      'Red Diamonds act as universal 1:1 voucher currency across every in-game pack, privilege card, and event pass without resetting VIP point progression.',
      'Never trickle-pull Faction Scrolls or Wish Summons outside 7-day milestone cycles—hoard until you can guarantee the S+ Hero Selection Chest pity threshold in one full rotation.',
      'Redeem monthly gift codes (Avatar → Exchange Code) first to bank 500–1,500 free Diamonds + Common Summon Scrolls before budgeting any Red Diamond pack.'
    ],
    sections: [
      {
        id: 'red-diamond-mechanics',
        heading: '1. How Red Diamonds Work vs. Regular Blue/Purple Gems',
        paragraphs: [
          'New Hero Clash commanders often confuse standard summon Gems (earned daily from arena, tower, and idle adventure chests) with Red Diamonds. Inside the Hero Clash cash shop, Red Diamonds are a 1:1 real-money voucher currency: anything priced at $4.99, $9.99, $19.99, or $99.99 USD on screen—including Monthly Privilege Cards, Growth Funds, Hero Awakening Passes, and limited 7-day Wish Event bundles—deducts Red Diamonds first before prompting Apple App Store or Google Play billing.',
          'Even better, spending Red Diamonds inside the game triggers the exact same VIP EXP, Cumulative Top-Up Event milestones, and First-Purchase bonuses as swiping a card directly in-app, while avoiding mobile app-store regional markup fees when loaded via official-compatible UID channels.'
        ]
      },
      {
        id: 'split-pack-9999-anomaly',
        heading: '2. The 2× 9,999 Split-Pack Anomaly: Saving $9.60 Over the $199.99 Tier',
        paragraphs: [
          'In nearly every mobile RPG, the largest $199.99 whale bundle offers the highest currency-per-dollar yield. Auditing all nine Hero Clash Red Diamond tiers side by side exposes a striking pricing inversion at the very top of the chart!',
          'Look at the exact numbers verified in our Hero Clash Split-Pack Optimizer: the 9,999 + 400 Bonus Pack delivers 10,399 Red Diamonds for $88.20 via UID direct recharge (an 11.8% discount off $99.99 in-app retail, yielding 117.90 RD per $1 USD). Meanwhile, the flagship 19,999 + 800 Bonus Pack delivers 20,799 Red Diamonds for $186.00 (only a 7.0% discount off $199.99, dropping efficiency down to 111.82 RD per $1 USD)!',
          'Compare buying 2× 9,999 Packs ($88.20 × 2 = $176.40 for 20,798 Red Diamonds) against 1× 19,999 Pack ($186.00 for 20,799 Red Diamonds): you pay $9.60 EXTRA for literally 1 single Red Diamond if you tap the 19,999 button! Across every tier from $4.99 (519 RD / $4.41 = 117.7 RD/$) through $99.99 (10,399 RD / $88.20 = 117.9 RD/$), efficiency peaks at the 9,999 tier—so whale event budgets of 20k, 30k, or 40k Red Diamonds should ALWAYS be split into multiples of 9,999 packs.'
        ],
        table: {
          caption: 'Hero Clash Red Diamonds Efficiency Audit: Why 2× 9,999 Beats 1× 19,999',
          headers: ['Pack Strategy', 'Total Red Diamonds', 'In-App Store Cost', 'UID Direct Cost', 'Net Yield & Verdict'],
          rows: [
            ['1× 999 + 40 Pack', '1,039 RD', '$9.99 USD', '$8.82 USD', '117.80 RD/$ — Ideal Monthly Card + small pass'],
            ['1× 1,999 + 80 Pack', '2,079 RD', '$19.99 USD', '$17.64 USD', '117.86 RD/$ — Exact $19.99 Season Pass match'],
            ['1× 4,999 + 200 Pack', '5,199 RD', '$49.99 USD', '$44.10 USD', '117.89 RD/$ — Mid-tier event milestone'],
            ['1× 9,999 + 400 Pack', '10,399 RD', '$99.99 USD', '$88.20 USD', '117.90 RD/$ — Highest single-pack efficiency!'],
            ['2× 9,999 + 400 Split', '20,798 RD', '$199.98 USD', '$176.40 USD', 'Saves $23.58 vs App & $9.60 vs 19,999 Pack!'],
            ['1× 19,999 + 800 Pack', '20,799 RD', '$199.99 USD', '$186.00 USD', '111.82 RD/$ — AVOID ($9.60 wasted for 1 RD)']
          ]
        }
      },
      {
        id: 's-plus-awakening-priority',
        heading: '3. S+ Carry Awakening Order: Funneling Resources Into One Hyper-Carry',
        paragraphs: [
          'On the gameplay side, Hero Clash punishes horizontal roster spreading severely. Six Mythic+ S-tier heroes at Level 240 will get swept in three turns by one Eternal-awakened S+ hyper-carry (such as Alvarez early-to-mid, followed by Sparta, Porcelina, or Sophia) backed by five low-investment tank/support buffers sitting inside Spirit Tower level-sync slots.',
          'Funnel 100% of your S+ Faction Selection Chests, Exclusive Gear stones (+30/+40 breakpoints), and Stigmata sets into your single main DPS carry until they hit Eternal awakening + Lv.30 Exclusive Gear before starting your second S+ damage dealer. Use Spirit Tower link slots for niche PvE/Tower utility supports so you never waste scarce Awakening Essence resetting side projects.'
        ]
      },
      {
        id: 'event-hoarding-cycles',
        heading: '4. Seven-Day Event Hoarding: Scrolls, Relics & Wish Summons',
        paragraphs: [
          'Recurring weekly events reward milestone tiers with S+ Hero Shards and Artifact Selection Chests, but progress resets to zero when the event banner rotates out. Pulling 120 Summon Scrolls on a banner whose S+ chest sits at 300 pulls forfeits the capstone reward completely. Hold Common Scrolls, Faction Crystals, and Relic Wishes in inventory until your stash clears a full reward loop in one sitting.'
        ]
      },
      {
        id: 'exchange-codes-and-uid-safety',
        heading: '5. Monthly Exchange Codes & Player ID + Server Verification',
        paragraphs: [
          'Before topping up, check our Hero Clash Hub Overview table for current Exchange Codes: tap your top-left Avatar → Exchange Code and enter active case-sensitive strings to collect free Diamonds and Scrolls in 30 seconds. When using UID recharge, double-check BOTH your numeric Player ID AND your exact Server Number from the profile popup—never share your bound Google/Facebook/Apple login credentials.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Buying the single 19,999 Red Diamonds pack ($186.00)',
        fix: 'Always split into 2× 9,999 packs ($176.40 total) to pocket $9.60 USD savings while giving up only 1 single Red Diamond.'
      },
      {
        title: 'Spreading S+ Awakening chests across three unfinished DPS heroes',
        fix: 'Max one S+ hyper-carry to Eternal + Exclusive Gear 30 first—solo carries push 4–6 full campaign chapters deeper for higher idle AFK gold/EXP.'
      },
      {
        title: 'Spending Faction Crystals one by one outside milestone weeks',
        fix: 'Bank Faction Crystals and Scrolls until you hit a full capstone threshold during an active reward rotation.'
      }
    ]
  },
  {
    gameSlug: 'gta-6',
    title: 'GTA 6 Leonida Planning Guide: Confirmed Vice City Facts vs. Rumors, Fence Math & Console Tax Gift Cards',
    metaDescription: 'Clear-eyed GTA 6 preparation & economy modeling guide: confirmed Rockstar Leonida/Lucia/Jason facts vs. fake leaks, crew/fence payout math, and exact PS5/Xbox US sales-tax gift card stacks.',
    eyebrow: 'Official Rockstar Facts + Console Checkout Math',
    updatedDate: '2026-11-30',
    verifiedAgainst: 'Official Rockstar Games Leonida Announcements & PSN/Xbox US Tax Denominations',
    readingMinutes: 10,
    executiveSummary: [
      'Strict fact boundary: Rockstar has officially confirmed the State of Leonida (Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia, Mount Kalaga), protagonists Lucia Caminos & Jason Duval, and PS5 / Xbox Series X|S launch—zero official cheat codes exist pre-launch.',
      'A $69.99 Standard Edition on PSN or Xbox Store actually bills $74.19–$76.99 in most US states with digital sales tax—buying a single $70 wallet stack leaves you $4–$7 short on launch night!',
      'Using our Console Wallet Denomination Optimizer prevents leftover dead credit by computing exact $10 / $20 / $25 / $50 / $100 PSN & Xbox card combinations after your state tax rate.',
      'Our Leonida Heist Payout Calculator models classic Rockstar gross-to-net deductions—separating fence laundering cuts from crew driver/hacker shares so squad planners understand net cash scaling.'
    ],
    sections: [
      {
        id: 'confirmed-facts-vs-rumors',
        heading: '1. Confirmed Rockstar Games Facts vs. Unverified Internet Rumors',
        paragraphs: [
          'Few upcoming releases generate more fabricated "leak tables" and fake button-combo cheat pages than Grand Theft Auto VI. On DropCodex, we maintain a hard editorial firewall between officially confirmed Rockstar Games / Take-Two announcements and baseline economic modeling.',
          'What is 100% officially confirmed by Rockstar Games: GTA VI takes place across the modern State of Leonida, anchored by neon-soaked Vice City alongside five distinct surrounding regions—the tropical Leonida Keys archipelago, the untamed Grassrivers wetlands, industrial Port Gellhorn, manufacturing hub Ambrosia, and northern wilderness Mount Kalaga National Park. The story follows dual protagonists Lucia Caminos and Jason Duval, launching first on PlayStation 5 and Xbox Series X|S.',
          'What does NOT exist yet: official PS5/Xbox button cheat codes, finalized GTA Online 2 Shark Card names, or unpacked retail build item IDs. Any website claiming "working GTA 6 money cheats" before console launch is publishing clickbait—we only index real cheat strings once verified inside retail console builds.'
        ]
      },
      {
        id: 'console-sales-tax-wallet-math',
        heading: '2. Why $70 in PSN/Xbox Gift Cards Fails Checkout: US State Sales Tax Math',
        paragraphs: [
          'Millions of PlayStation 5 and Xbox Series X|S players preload console wallet credit ahead of major launches using discounted digital gift cards rather than linking credit cards directly to console accounts. The single most common launch-night headache happens at checkout: a player redeems $70.00 of wallet cards for a $69.99 Standard Edition (or $100.00 for a $99.99 Deluxe Edition), clicks Pre-Order, and hits an "Insufficient Wallet Funds" error screen because digital state/local sales tax pushes total checkout well past face price!',
          'Let us walk through three concrete US state tax scenarios verified in our GTA 6 Console Wallet Denomination Calculator using standard US store denominations ($10, $20, $25, $50, $100):',
          'Scenario A — Zero Digital Tax State (e.g. Oregon, Delaware, Montana, New Hampshire — verify your local ZIP code): $69.99 × 1.00 = $69.99 total → Redeem 1× $50 + 1× $20 = $70.00 wallet loaded ($0.01 leftover). Scenario B — 6.25%–7.50% State Tax (e.g. Texas, Florida county surtax, Illinois, California local districts where digital goods are taxed): $69.99 × 1.075 = $75.24 total → A $50 + $25 stack ($75.00) falls $0.24 short! You need 1× $50 + 1× $20 + 1× $10 = $80.00 (or $50 + $25 + $10 = $85.00 if $20 codes are out of stock), leaving usable PSN/Xbox credit for DLC. Scenario C — $99.99 Deluxe Edition at 8.25% Tax: $99.99 × 1.0825 = $108.24 total → 1× $100 + 1× $10 = $110.00 wallet loaded ($1.76 leftover)!'
        ],
        table: {
          caption: 'PS5 & Xbox Series X|S Wallet Card Stacks After US Digital Sales Tax',
          headers: ['Edition & Tax Rate', 'Exact Checkout Total', 'Minimum Gift Card Combo', 'Wallet Loaded & Spare Credit'],
          rows: [
            ['$69.99 @ 0.0% Tax', '$69.99 USD', '1× $50 + 1× $20', '$70.00 Loaded (+$0.01 Spare)'],
            ['$69.99 @ 6.0% Tax', '$74.19 USD', '1× $50 + 1× $25', '$75.00 Loaded (+$0.81 Spare)'],
            ['$69.99 @ 7.5% Tax', '$75.24 USD', '1× $50 + 1× $20 + 1× $10', '$80.00 Loaded (+$4.76 Spare)'],
            ['$99.99 @ 0.0% Tax', '$99.99 USD', '1× $100 Card', '$100.00 Loaded (+$0.01 Spare)'],
            ['$99.99 @ 7.5% Tax', '$107.49 USD', '1× $100 + 1× $10', '$110.00 Loaded (+$2.51 Spare)'],
            ['$99.99 @ 9.5% Tax', '$109.49 USD', '1× $100 + 1× $10', '$110.00 Loaded (+$0.51 Spare)']
          ]
        }
      },
      {
        id: 'heist-fence-and-crew-modeling',
        heading: '3. Gross-to-Net Heist & Fence Laundering Math Explained',
        paragraphs: [
          'Across Rockstar’s modern crime sandboxes, mission briefings always advertise the flashy Gross Take on the whiteboard while deducting two separate percentage cuts before spendable cash hits your character’s pocket: (1) Fence / Laundering Channel Fees on marked bills, stolen luxury vehicles, or contraband cargo, and (2) Support Crew Cuts paid to hired drivers, gunmen, and security hackers.',
          'Our Leonida Payout & Fence Solver models sequential vs. additive cut structures clearly so players see why cheaper crew hires are a trap whenever losing an elite hacker costs 20 seconds inside a vault. For example, on a $165,000 raw vault score with a 12% fence cleaning fee (-$19,800 → $145,200 cleaned) and a 25% full crew share (-$36,300), net spendable cash lands at $108,900—whereas hiring a budget crew (15% share) that fumbles 25% of vault trays ($123,750 gross) drops net payout down to $92,565 despite the lower crew cut!'
        ]
      },
      {
        id: 'ps5-xbox-storage-and-display-prep',
        heading: '4. Hardware Readiness: NVMe SSD Free Space & HDMI 2.1 VRR Settings',
        paragraphs: [
          'Current-generation open worlds streaming dense Vice City traffic, volumetric weather across the Grassrivers, and instant character switching demand high-speed PCIe Gen4 NVMe storage. Reserve at least 150–180 GB of internal console SSD or M.2 expansion slot space (external USB HDDs cannot launch native PS5 or Xbox Series X|S titles) and verify HDMI 2.1 Variable Refresh Rate (VRR) + 120Hz container output is enabled on compatible TVs/monitors to smooth frame pacing.'
        ]
      },
      {
        id: 'region-lock-gift-card-warning',
        heading: '5. Console Gift Card Region Matching Rules (Avoid Unredeemable Codes)',
        paragraphs: [
          'PlayStation Network and Xbox gift cards are strictly currency-and-region locked! A US Dollar ($ USD) PSN code will ONLY redeem on a PlayStation Network account registered to the United States—it will fail on UK (£ GBP), EU (€ EUR), or Canadian ($ CAD) PSN accounts even though Canada uses dollars. Always verify your console account’s registered storefront country before purchasing any digital wallet code.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Buying $75 of cards ($50 + $25) for a $69.99 game in a 7.5%+ tax state',
        fix: '$69.99 × 1.075 = $75.24—leaving your checkout $0.24 short! Run your exact local tax % in our calculator first.'
      },
      {
        title: 'Purchasing a US PSN code for a Canadian or European PSN account',
        fix: 'PSN and Xbox wallet codes are strictly region-locked to the country chosen when your console account was created.'
      },
      {
        title: 'Trusting pre-release "GTA 6 Cheat Code" or "PC Beta Download" links',
        fix: 'GTA VI launches on PS5 & Xbox Series X|S with zero PC beta—any "GTA6_Beta.exe" download online is malware.'
      }
    ]
  },
  {
    gameSlug: 'dungeonbound',
    title: 'Dungeonbound Forge Math, 16-Set Breakpoints & Secret Unlocks Guide (v1.0.22)',
    metaDescription: 'Client-extracted Dungeonbound strategy guide (Build #26936414, Patch v1.0.22): exact Lead 100% + Trail 75% fusion math, 16 set bonuses, 9 quest weapons, and The Kidd unlock.',
    eyebrow: 'CLIENT CODE AUDIT · ITEMFORGE.GD & QUESTS.JSON',
    updatedDate: '2026-12-01',
    verifiedAgainst: 'Godot 4.7.2 Build #26936414 · Patch v1.0.22 (The Kidd & Co-op Forge)',
    readingMinutes: 8,
    executiveSummary: [
      'Fusion Slot Order Costs 25% Stats: In ItemForge.make_fused(), Lead Slot A retains 100% of its stats while Trail Slot B transfers exactly 75% (FUSE_BONUS_SHARE = 0.75). Always put your highest-stat stat-stick in Lead Slot A.',
      'Twin Triggers & Shared Clocks: Fusing two timed items with different effects merges them onto a single clock running at (Clock_A + Clock_B) × 0.5s; matching on-hit statuses multiply chance and average stacks by 1.25x (FUSE_FACTOR).',
      '3-Tag Cap & [4 / 6 / 8] Set Tiers: Every fused item keeps at most 3 unique set tags (Lead tags take priority). Reaching 4, 6, or 8 total tag counts across equipped gear unlocks Tier 1–3 set multipliers.',
      'Secret Heroes & 9 Quest Weapons: Inflict 6 distinct statuses in one battle to unlock The Kidd (v1.0.22 Hex jester); beat 25 Jerrys to unlock Jerry; complete 9 cumulative milestones in quests.json to add Sanguine Rapier, Emberbreaker, and Gildmarch Scepter to your loot pool.'
    ],
    sections: [
      {
        id: 'fusion-forge-exact-formulas',
        heading: '1. Exact Fusion Forge Math: Why Lead vs. Trail Slot Order Matters',
        paragraphs: [
          'Most players treat the Fusion Forge in Dungeonbound as a symmetric 50/50 combiner and accidentally throw away a quarter of their primary weapon or armor scaling. Inside the client script game/scripts/data/item_forge.gd, the function ItemForge.make_fused(a, b) defines const FUSE_BONUS_SHARE = 0.75. For every integer stat (bonus_hp, bonus_atk, bonus_armor, bonus_thorns) and floating-point stat (Crit, Dodge, Multi Trigger, Lifesteal, Speed, status bonus damage), the resulting fused piece computes round(Stat_A + Stat_B × 0.75).',
          'Worked Example: Suppose you fuse Titan’s Breastplate (+234 Max HP, +60 Block) with a utility Rare chest (+30 Max HP, +20 Block, timed heal trigger). Placing Titan’s Breastplate in Lead Slot A yields round(234 + 30 × 0.75) = 257 Max HP and round(60 + 20 × 0.75) = 75 Block. Reversing the two slots drops your result to round(30 + 234 × 0.75) = 206 Max HP and round(20 + 60 × 0.75) = 65 Block—costing you 51 Max HP and 10 Block from the exact same two items!',
          'Trigger & Tag Inheritance Rules: Beyond raw stats, Lead Slot A keeps its primary trigger in Slot 1 while Trail Slot B’s active trigger migrates into trigger2 (unless both triggers are identical, in which case their effect amounts add together cleanly). When both parents use timed triggers with different effects or unequal cooldowns, _join_base_clock() averages their intervals via max(1.0s, (Clock_A + Clock_B) × 0.5) seconds. Finally, the fused item inherits up to 3 unique set tags (reading Lead Slot A’s tags first, then Trail Slot B’s), takes max(Level_A, Level_B) and max(Rarity_A, Rarity_B), and rolls a hidden 10% chance for +1 Multicast (20% on Colossal Mega Anvils).'
        ],
        bullets: [
          'Same On-Hit Status (FUSE_FACTOR = 1.25): Merging two Burn or two Poison weapons sets chance to min(100%, max(Chance_A, Chance_B) × 1.25) and stacks to ceil((Stacks_A + Stacks_B) / 2 × 1.25).',
          'Rarity-Up Anvil (RARITY_UP_RATIO = 1.25): Upgrading an item’s rarity tier multiplies scalable stats by 1.25x without consuming a second parent item.',
          'Blessing Shrine (BLESS_SHARE = 0.10): Grants +10% to flat stats or rolls a 25% chance to add a 20% on-hit status (Burn, Poison, Bleed, Freeze, or Vulnerable) scaling up to 10 stacks on deep floors.',
          'Curse Altar (CURSE_STAT_SHARE = 0.50): Grants a massive +50% stat share (plus +15% per climb floor) paired with one randomized bane—high risk, massive Tempo spike.'
        ]
      },
      {
        id: 'sixteen-set-bonuses-table',
        heading: '2. All 16 Extracted Set Bonuses & [4 / 6 / 8] Breakpoint Tiers',
        paragraphs: [
          'Client script game/scripts/data/set_bonuses.gd defines const SET_TIERS = [4, 6, 8]. Whenever your equipped inventory reaches 4, 6, or 8 matching tags, that set activates Tier 1, Tier 2, or Tier 3 scaling. Keep in mind a critical client note: percentage-of-base modifiers (such as Dragon +12% of base Dmg or Arcane +8% of base Dmg) multiply your hero’s innate base stats before equipment—making flat +Dmg/Lifesteal sets stronger early and % Multi Trigger / % Crit sets stronger once weapon slots scale.'
        ],
        table: {
          caption: 'Extracted SetBonuses.DESCRIPTIONS (4 / 6 / 8 Tag Breakpoints)',
          headers: ['Set Tag', 'Tier 1 Base Effect (Scales at 4 / 6 / 8 Pieces)', 'Best Hero & Build Synergy'],
          rows: [
            ['Lightning', '+8% Multi Trigger', 'Rogue dual-wield, Mage burst, and timed trigger engines'],
            ['Vampiric', '+2 Dmg, +5% of base Dmg, +10% Lifesteal', 'Sustain bruisers, Sanguine Rapier, and deep endless climbs'],
            ['Holy', '25% of your healing also smites your foe, +4% Luck', 'Paladin & The King Regen/Heal-to-Damage conversion builds'],
            ['Dragon / Demon', 'Dragon: +12% base Dmg, +5% Crit · Demon: +3 Dmg, +6% base Dmg, +5% Crit', 'Restricted elite/boss drop tags for high-crit burst boards'],
            ['Metal / Earth', 'Metal: +8% Block Chance (+5 Block & 2 Resilient in Roguelike) · Earth: +3 Block, +15% base Block, +12% base HP, +1 Regen heal', 'Joshua (Warrior) & Paladin unbreakable Block/Thorns walls'],
            ['Fire / Poison / Frost', '+10% chance to inflict Burn / Poison / Freeze on hit', 'Alchemist status stacking & unlocking The Kidd (6 statuses)'],
            ['Undead / Haunted', 'Undead: +4 Thorns + 1.5% Max HP as Thorns · Haunted: +2 Dmg, +4% base Dmg, +6% Terror on hit, +3% vs Terrified', 'Max-HP Thorns tanks & Pumpkin Head Terror boards'],
            ['Arcane / Wind / Beast', 'Arcane: +8% base Dmg, +5% Crit, +3% Dodge · Wind: +2 Spd, +4% Spd · Beast: +5% Crit, +1 Spd, +2% Spd', 'Archer tempo volleys & Draft Arena speed-control openers'],
            ['Neutral', '+1 Dmg, +10 Max HP, +1 Block, +3% of base Dmg, Max HP and Block', 'Flexible hybrid tag on rings, utility gear & Prospector’s Kit']
          ]
        }
      },
      {
        id: 'quest-weapons-and-secret-heroes',
        heading: '3. Unlocking All 9 Hidden Quest Weapons, The Kidd (v1.0.22) & Jerry',
        paragraphs: [
          'Nine powerful weapons and trinkets never appear in your shop or drop tables until you complete their corresponding milestone in game/data/quests.json. Prioritize fusing 15 items across early runs to unlock Emberbreaker (fuse_15), inflicting 500 cumulative statuses to unlock Venom Claw (septic_reaver / inflict_500), and killing 500 enemies for Sanguine Rapier (kill_500). Deeper milestones unlock Bear Claw (ursine_ripper, 2,000 kills), Galeforce Trident (10 boss kills), Hoardmaster Scepter (gildmarch_scepter, clear all 5 dungeons), Prospector’s Kit (50 upgrades), and Storm Sabre (stormbound_sabre, curse 15 items). For Perfection (item_lv10 → Bedrock Axe / foundation_cleaver), hoard Legendary Prism of Ascension gems (2% roll chance in GemDB.roll) alongside anvil upgrades on a single carry weapon.',
          'To unlock Patch v1.0.22’s jester hero The Kidd in a single run, pick Rogue or Alchemist and assemble six distinct status sources before a tanky Act 2/3 boss: Poison (Jade gem or Poison dagger), Burn (Fire Opal or Torch/Fire wand), Bleed (Bloodstone or Bleed blade), Freeze (Frost ring/wand), Vulnerable (Curse/Blessing roll or heavy mace), and Slow/Blind/Stun. The moment six unique status icons tick on the same enemy in one battle, The Kidd unlocks permanently along with his Deck of Cards starter and Hex rupture pool.'
        ]
      },
      {
        id: 'draft-arena-and-socket-gems',
        heading: '4. Socket Gem Odds (GemDB) & Draft Arena / Co-op Forge Strategy',
        paragraphs: [
          'Every gem drop first rolls two independent jackpot checks inside GemDB.roll(): a 2% chance for Prism of Ascension (+1 permanent item level) and a 3% chance for Echo Crystal (+1 Multicast). Note that since Patch v1.0.18, Echo Chime gains +1 Multicast every 2 levels and forging no longer stacks duplicate Echo Chime multicasts—making natural Echo Crystals and the 10%/20% forge multicast roll even more valuable.',
          'In daily Draft Arena (v1.0.18–v1.0.22), save at least one of your three shared rerolls for Floor 2+ four-choice draft picks or Draft Shrines rather than burning all three on the hero screen. In Co-op Runs, coordinate tags before entering the Co-op Forge (v1.0.21+): because every player’s submitted item returns forged with the rest of the party’s pieces, feeding complementary status triggers without exceeding the 3-tag ceiling creates absurdly dense endgame boards.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Placing your high-stat Legendary in Trail Slot B instead of Lead Slot A at the Forge',
        fix: 'Trail Slot B loses 25% of all base stats (FUSE_BONUS_SHARE = 0.75). Always put the biggest stat-stick in Lead Slot A and the utility trigger piece in Trail Slot B.'
      },
      {
        title: 'Trying to stack Echo Chime Multicast via repeated forging',
        fix: 'Patch v1.0.18 disabled forging multicast stacking on Echo Chime (it now scales +1 Multicast every 2 item levels instead). Use Prism of Ascension gems or anvil upgrades to level it.'
      },
      {
        title: 'Diluting fused items across 5+ random set tags',
        fix: 'Fused items cap at 3 unique set tags (inheriting Lead Slot A tags first). Plan around tight 4-piece and 6-piece set breakpoints like Lightning + Vampiric or Metal + Earth.'
      }
    ]
  },
  {
    gameSlug: 'age-of-spirits',
    title: 'Age of Spirits Strategy, Spirit Credit Math, Any-Pack Selection & Login Top-Up Security Guide',
    metaDescription:
      'Complete Age of Spirits progression and top-up efficiency guide: compare all 6 Spirit Credit denominations and 7 Any-Pack USD bundles (15.2%–16.3% off), avoid fake redeem code traps, and follow Login Top-Up password hygiene.',
    eyebrow: 'Live Storefront Rate Audit & Tribal Progression',
    updatedDate: '2026-12-06',
    verifiedAgainst: 'LootBar Age of Spirits Catalog (13 SKUs) & Google Play leyi.ageofspirits',
    readingMinutes: 6,
    executiveSummary: [
      'Every Spirit Credit pack from 999 SC ($8.37 vs. $9.99) to 9,999 SC ($83.70 vs. $99.99) delivers 16.2%–16.3% off retail and yields between 119.35 and 119.46 Spirit Credits per USD—less than 0.1% spread between smallest and largest batches.',
      'For sub-$10 in-game offers, Any $0.99 Pack ($0.84) and Any $4.99 Pack ($4.19) beat holding idle Spirit Credits because you avoid paying for unused currency remainder.',
      'Unlike UID-only recharge titles, Age of Spirits currently runs on Login Top-Up (Leyi or Facebook login, password, and Character Name on International Servers), making temporary-password rotation mandatory before and after checkout.',
      'Verified December 2026 audit confirms zero active public gift/redeem codes exist for Age of Spirits yet—ignore recycled code farms listing unrelated LeyiGames titles.'
    ],
    sections: [
      {
        id: 'pack-math',
        heading: '1. Spirit Credit Unit Efficiency & Direct Any-Pack Math',
        paragraphs: [
          'Players who spend inside LeyiGames’ tribal strategy RPG Age of Spirits face two distinct purchase channels: buying convertible Spirit Credits (ranging from 999 SC to 9,999 SC) or purchasing direct "Any $X Pack" fulfillment vouchers covering $0.99 through $99.99 bundles. Because App Store and Google Play retail checkouts bill full dollar tiers while International Server storefronts discount every SKU into a tight 15.2%–16.3% savings corridor, picking the right denomination is mostly about preventing stranded leftover balance rather than chasing a deep whale-tier bonus.',
          'Looking closely at the 6 Spirit Credit tiers reveals a remarkably flat curve. The entry 999 SC tier costs $8.37 against $9.99 retail ($1.62 saved, or 119.35 SC per USD). Stepping up to 1,999 SC ($16.74), 2,999 SC ($25.11), 3,999 SC ($33.48), and 4,999 SC ($41.85) trims the cost to exactly 16.3% off across the board, while the 9,999 SC flagship costs $83.70 against $99.99 retail ($16.29 saved, peaking at 119.46 SC per USD). That difference of 0.11 SC per dollar between the $8.37 pack and the $83.70 pack means you never need to force a $99.99 purchase purely for bonus efficiency. Instead, use exact combinations—such as 1× 1,999 SC + 1× 999 SC ($25.11 total) or a single 2,999 SC pack ($25.11)—to land directly on the target event threshold.'
        ],
        table: {
          caption: 'All 13 Live Age of Spirits Storefront SKUs (Official Retail vs. International Login Top-Up)',
          headers: ['Tier / Voucher', 'Official Retail', 'LootBar Price', 'USD Saved', 'Discount & Rate'],
          rows: [
            ['999 Spirit Credit', '$9.99', '$8.37', '$1.62', '16.2% off · 119.35 SC/$'],
            ['1,999 Spirit Credit', '$19.99', '$16.74', '$3.25', '16.3% off · 119.41 SC/$'],
            ['2,999 Spirit Credit', '$29.99', '$25.11', '$4.88', '16.3% off · 119.43 SC/$'],
            ['3,999 Spirit Credit', '$39.99', '$33.48', '$6.51', '16.3% off · 119.44 SC/$'],
            ['4,999 Spirit Credit', '$49.99', '$41.85', '$8.14', '16.3% off · 119.45 SC/$'],
            ['9,999 Spirit Credit', '$99.99', '$83.70', '$16.29', '16.3% off · 119.46 SC/$'],
            ['Any $0.99 Pack', '$0.99', '$0.84', '$0.15', '15.2% off · Direct Bundle'],
            ['Any $4.99 Pack', '$4.99', '$4.19', '$0.80', '16.0% off · Monthly Pass'],
            ['Any $19.99 Pack', '$19.99', '$16.74', '$3.25', '16.3% off · Direct Bundle'],
            ['Any $29.99 Pack', '$29.99', '$25.11', '$4.88', '16.3% off · Direct Bundle'],
            ['Any $39.99 Pack', '$39.99', '$33.48', '$6.51', '16.3% off · Direct Bundle'],
            ['Any $49.99 Pack', '$49.99', '$41.85', '$8.14', '16.3% off · Direct Bundle'],
            ['Any $99.99 Pack', '$99.99', '$83.70', '$16.29', '16.3% off · Direct Bundle']
          ]
        }
      },
      {
        id: 'tribe-progression',
        heading: '2. Early-Game Hearth-Fire, Shaman Capture & Budget Priorities',
        paragraphs: [
          'Age of Spirits opens with a settlement survival loop centered around keeping the tribal Hearth-Fire burning while expanding worker queues across timber camps, crystal veins, and wilderness hunting routes. Spending impulsively on raw summon scrolls during Week 1 usually stalls account power because under-leveled Hearth-Fire and warehouse caps bottleneck both villager stamina and building upgrades. Your best return on the first $5–$25 comes from unlocking permanent builder utility and sustained daily income passes—which map cleanly to Any $0.99 Pack ($0.84) and Any $4.99 Pack ($4.19) before reserving $16.74–$41.85 bundles for limited Shaman capture events.',
          'Once your tribe transitions from survival micromanagement into Shaman recruitment and alliance skirmishes, bundle discipline becomes even more important. Hostile Shamans defeated on expedition nodes and summoned banners require steady crystal and gear investment to scale into mid-game rallies. Pair daily crystal gathering timers with targeted event top-ups only when guaranteed milestone thresholds sit within reach rather than pulling blindly on standard pools.'
        ],
        bullets: [
          'Starter Budget ($4.19–$8.37): Use Any $4.99 Pack ($4.19) on permanent queue/monthly value cards before dipping into the 999 SC tier ($8.37).',
          'Mid-Spend Event Threshold ($25.11–$41.85): Compare in-game bundle prices first; if the limited event box costs $29.99, Any $29.99 Pack ($25.11) and 2,999 SC ($25.11) tie identically on dollar cost.',
          'Zero-Surplus Rule: Never jump from a $41.85 spend to $83.70 "for a better ratio"—because 9,999 SC only improves efficiency by 0.01% over 4,999 SC ($41.85).'
        ]
      },
      {
        id: 'login-security',
        heading: '3. Login Top-Up Security Protocol & Verified Redeem Code Status',
        paragraphs: [
          'Transparency matters when comparing third-party storefronts against official app stores. Unlike pure UID-only games where you paste a numeric player ID, Age of Spirits fulfills International Server orders through Login Top-Up requiring your Leyi account or Facebook login email, password, and exact Character Name. If you prefer zero credential handling at any price, purchase directly via Google Play or the Apple App Store and treat the calculator as an App Store budget tracker.',
          'If you do choose discounted Login Top-Up fulfillment to save 16.3%, mitigate credential risk strictly: bind a dedicated Leyi email instead of your primary personal Facebook if possible, set a brand-new unique temporary password before placing the order, stay completely logged out of the game client while the order processes, confirm your exact server Character Name twice, and immediately rotate back to a fresh unique password once your packs arrive. Finally, keep expectations grounded on freebies: as of December 2026, Age of Spirits has zero verified public redeem codes—any site claiming secret "AOS777" or "SPIRITS999" strings is serving unverified SEO filler.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Assuming Age of Spirits supports password-free UID top-ups',
        fix: 'It uses Login Top-Up on International Servers. Switch to a temporary password before checkout, log out during fulfillment, and change passwords afterward—or stick to Play Store / App Store direct checkout.'
      },
      {
        title: 'Overbuying 9,999 Spirit Credits expecting a steep whale-tier bonus',
        fix: 'Every tier from 1,999 SC to 9,999 SC sits at an identical 16.3% discount (119.41 to 119.46 SC/$). Buy only the exact Spirit Credits or Any-Pack voucher your event requires.'
      },
      {
        title: 'Wasting time entering fake "AOS666 / AOS999" redeem codes',
        fix: 'Verified checks show 0 active public gift codes as of December 2026. Watch official in-game notices rather than third-party generator lists.'
      }
    ]
  },
  {
    gameSlug: 'horde-of-distraction',
    title: 'Horde of Distraction Skill Tree Math, Secret Cow Crown, Affix Caps & Boss Guide',
    metaDescription:
      'Extracted directly from Horde of Distraction Unity 6000.0.31f1 Demo binaries: full 19-node skill tree Gold table (1,712,547g cap), Cow Crown Secret Cow Level trigger, +10% Coin Damage cap, Rarity tables, and Demon Boss mechanics.',
    eyebrow: 'Unity 6000.0 Binary Extract & Progression Math',
    updatedDate: '2026-12-06',
    verifiedAgainst: 'Horde of Distraction Demo (AppID 4407700) Assembly-CSharp.dll & data.unity3d',
    readingMinutes: 8,
    executiveSummary: [
      'Unpacking UpgradeNodeData across all 19 nodes confirms a total full-tree budget of 1,712,547 Gold, driven by exponential AutoCostMulStep formulas (`lastCost * 1.8x–3.0x`) on seven endgame nodes.',
      'Rush Looting (200 Gold, gated behind Might Lv1 + Vitality Lv1) in your opening runs—unlocking equipment drops triggers a fixed 7-item starter drop sequence covering Boots, Belt, Gloves, Cuirass, Shield, and Helmet.',
      'PlayerStats.GetCoinBasedDamageBoost clamps the Gilded / of Greed coin-hoarding affix at a hard +10% ceiling (`Min(..., 1.1)`), capping value at 2,000–10,000 banked Gold.',
      'Merging two Quest Pieces creates the Cow Crown helmet (`IsCowCrown`); entering any run with it equipped activates the Secret Cow Level sequence and spawns Secret Cow enemies (`140 HP, 900 Gold, 100% equipment drop chance`).'
    ],
    sections: [
      {
        id: 'skill-tree-math',
        heading: '1. Complete 19-Node Skill Tree Cost Curve (1,712,547 Gold Total)',
        paragraphs: [
          'Horde of Distraction hides an aggressive late-game cost cliff inside `UpgradeNodeData.GetCostForLevel`. While early base stats follow hand-tuned arrays (`ManualCosts`), seven crucial scaling nodes—Armourer, Shieldmastery, Short Circuit, Arc Extension, Spontaneous Ignition, Sustained Burn, and Fire Front—switch to exponential multipliers (`lastManualCost * AutoCostMulStep`) once you push past their opening manual tiers. Combined across all 19 nodes, maxing the entire tree requires 1,712,547 Gold.',
          'The optimal progression path ignores expensive passive defenses early and sprints directly down the center spine: Might Lv1 (20g) -> Vitality Lv1 (45g) -> Looting (200g) unlocks item drops immediately in your first minute of play, with an extracted `Initial Drop Sequence Config` guaranteeing balanced starter slots rather than duplicate junk. From there, leveling Might to Lv3 unlocks Chain Lightning (3,000g unlock), while Haste Lv3 unlocks Pyromancer (10,000g unlock). Notice how top-heavy elemental scaling is: maxing Charged Atmosphere alone costs 410,000 Gold (70% trigger rate), and the three Fire Wall sub-nodes demand 430,000 Gold combined—more than all Might, Vitality, Haste, Reach, Mobilization, Legion, and Infestation levels put together.'
        ],
        table: {
          caption: 'Key Skill Tree Milestones, Prerequisite Gates & Total Max-Out Gold Costs',
          headers: ['Node Name', 'Max Lv', 'Prerequisite', 'Value Curve (Lv0 → Max)', 'Total Gold'],
          rows: [
            ['Might (Damage)', '8', 'None', '1 → 2 → 3 → 4 → 5 → 7 → 10 → 15 → 20 Dmg', '161,320g'],
            ['Vitality (Max HP)', '9', 'Might Lv1', '1× → 2× → 3× → 5× → 10× → 20× → 40× HP', '33,945g'],
            ['Haste (Attack Speed)', '4', 'Might Lv1', '1.0× → 1.5× → 1.65× → 1.8× → 2.0× Speed', '24,190g'],
            ['Looting (Gear Unlock)', '1', 'Vitality Lv1', 'Enables all 6 equipment drop slots', '200g'],
            ['Armourer / Shieldmastery', '8 / 8', 'Looting Lv1', 'Up to 9.68× Armor / 9.22× Block (×1.4/lv)', '141,224g / 138,518g'],
            ['Bloodlust (Vampirism)', '5', 'Looting Lv1', '1.0× → 2.5× → 3.5× → 5.0× → 8.0× → 15.0×', '128,450g'],
            ['Chain Lightning Branch', '1+7+4+4', 'Might Lv3', 'Up to 70% Chance · 2.0× Dmg · 6 Jumps', '533,000g (full)'],
            ['Pyromancer Fire Wall', '1+4+3+4', 'Haste Lv3', 'Up to 70% Chance · 4.0× Dmg · 10 Length', '440,000g (full)'],
            ['Spawn Trio (Mob/Legion/Rate)', '4+3+7', 'Reach Lv1', '6 Init · 5× Max Cap · 20× Spawn Speed', '97,900g (full)']
          ]
        }
      },
      {
        id: 'affixes-rarity-cap',
        heading: '2. Equipment Rarity Multipliers, Affix Slots & The +10% Coin Damage Cap',
        paragraphs: [
          'Every piece of equipment (Belt `+15 HP`, Boots `×1.10 Speed`, Cuirass `+10 Armor`, Gloves `+0.75 Attack Speed`, Helmet `+4% Crit`, Shield `+5% Block`) scales against `Rarity Config` multipliers from Rarity 0 (`0.9×` stat, `0.5×` sell price) through Rarity 5 (`1.4×` stat, `16×` sell price). Crucially, `AffixCounts` equals zero for Rarities 0 through 3—meaning only Tier 4 (1 affix) and Tier 5 (2 affixes) gear rolls secondary stat mods such as `Deadly / of Precision` (+2%–10% Crit), `Twin / of Echoes` (+5%–10% Double Hit), `Reaper’s / of Execution` (+0.5%–2% Execute), or `Blazing / of Flames` (+2%–4% Burn).',
          'Disassembling `PlayerStats.GetCoinBasedDamageBoost` uncovers one of the biggest economy myths for players stacking `Gilded / of Greed` gear (`stat_Coin based damage boost`, rolling `0.1%–0.5%` damage per 100 Gold held): the method ends with `Mathf.Min(..., 1.1f)`. Because 1.10 multiplier equals a strict +10% damage ceiling, carrying 100,000 unspent Gold gives zero extra damage over carrying 2,000 Gold on a 0.5% roll (or 10,000 Gold on a minimum 0.1% roll). Always invest excess coins immediately into Might, Haste, or Infestation instead of hoarding dead cash.'
        ],
        bullets: [
          'Talents XP Formula: `PlayerLevelConfig` requires `RoundToInt(350 * 1.5^(level - 2))` XP per level—meaning Lv2 costs 350 XP, Lv3 costs 525 XP (unlocking Celestial Hunter), and Lv6 costs 1,772 XP (unlocking Damage Reduction).',
          'Damage Reduction & Luck Branches: Talent branches cap at 5 picks (`0..4`): Double Hit reaches +20%, Critical hits +30%, Luck adds +9% Chest spawn, Celestial Hunter adds +20% Buff mob spawn, and Flat Resist adds +6 flat mitigation.',
          'Hit-Triggered Gold: `PlayerStats.IncrementHitCount` pays out gold bonuses every 100 hits rather than per kill, rewarding high Haste + Arc Extension + Double Hit attack density.'
        ]
      },
      {
        id: 'demon-boss-cow-level',
        heading: '3. Demon Boss Mechanics (9,000 HP) & Secret Cow Level Sequence',
        paragraphs: [
          'In Act 1 (`mobSpawn_Act 1`), enemy tiers escalate automatically by run damage progress: Level 1 Imps unlock immediately at `0.0093%`, Level 2 Skeletons (`140 HP, 900 Gold`) arrive at `0.25%`, and tanky Level 3 Fat Demons (`3,000 HP, 300 Dmg, 3,000 Gold, 20% Rarity 4–5 drop`) begin spawning at `3.33%` before the `boss_Demon` triggers at the 216,000 `BossDamageLimit`.',
          'Once Demon Boss spawns with `9,000 HP` and `5,000 XP`, watch two mechanics closely: it cycles teleport anchors every `8.0s ± 3.0s` while dropping 5 persistent damage zones (`100 DPS` plus `10% Max HP/s` drain) and charges a `3.5s` AoE slam (radius `5.0`, cooldown `5.0s`) dealing `80% of your Current HP` on impact. Bringing Bloodlust (Vampirism) and high Haste melts those phases cleanly for a `50,000 Gold` payday and 3 guaranteed Tier-5 drops. Finally, to unlock the Secret Cow Level (`StartSecretCowLevelSequence`), merge two Quest Pieces (`EquipmentType 7` and `8`) in your inventory into the Cow Crown helmet, equip it before pressing Start, clear the halted screen wave, slay the lone 150 HP Secret Cow, and click the center portal—trading the Crown (auto-replaced by your best stored helmet) for a dense pack of 140 HP Secret Cows dropping 900 Gold, 800 XP, and 100% gear loot each.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Hoarding 50,000+ Gold for Gilded / of Greed damage scaling',
        fix: 'GetCoinBasedDamageBoost is hard-capped at +10% (1.1x). Keep 2,000–10,000 Gold at most depending on your roll and spend every remaining coin on skill tree power.'
      },
      {
        title: 'Running the Secret Cow Level before backing up a good Helmet in Inventory',
        fix: 'Activating the center portal calls RemoveEquipmentPermanently on the Cow Crown and runs EquipBestHelmetFromInventory—keep a spare Crit Helmet in your bag beforehand.'
      },
      {
        title: 'Buying defensive armour nodes before Looting & Infestation spawn scaling',
        fix: 'Armourer (141,224g) and Shieldmastery (138,518g) scale slowly without drops. Unlock Vitality Lv1 -> Looting (200g) -> Might Lv3 -> Chain Lightning + Infestation first to multiply Gold per minute.'
      }
    ]
  },
];
